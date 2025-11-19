import { useState, useEffect } from "react";
import { Section, Note, TodoList, SortOption } from "@/types";
import { storage } from "@/lib/storage";
import { SectionTabs } from "@/components/SectionTabs";
import { NoteCard } from "@/components/NoteCard";
import { NoteEditor } from "@/components/NoteEditor";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import { PinModal } from "@/components/PinModal";
import { TodoListView } from "@/components/TodoListView";
import { NoteMenu } from "@/components/NoteMenu";
import { FindInNote } from "@/components/FindInNote";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Search, StickyNote, ListTodo, ArrowLeft, X } from "lucide-react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Index = () => {
  const [sections, setSections] = useState<Section[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [todoLists, setTodoLists] = useState<TodoList[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("date-modified");
  const [view, setView] = useState<"notes" | "todos">("notes");
  const [showFindInNote, setShowFindInNote] = useState(false);
  const [highlightedContent, setHighlightedContent] = useState("");

  // Modals
  const [showNewSection, setShowNewSection] = useState(false);
  const [showNewNote, setShowNewNote] = useState(false);
  const [showDrawing, setShowDrawing] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinModalConfig, setPinModalConfig] = useState<{
    mode: "set" | "verify";
    title: string;
    onSubmit: (pin: string) => void;
  } | null>(null);

  const [newSectionName, setNewSectionName] = useState("");
  const [newNoteTitle, setNewNoteTitle] = useState("");

  // Load data
  useEffect(() => {
    const loadedSections = storage.getSections();
    const loadedNotes = storage.getNotes();
    const loadedTodoLists = storage.getTodoLists();

    setSections(loadedSections);
    setNotes(loadedNotes);
    setTodoLists(loadedTodoLists);

    if (loadedSections.length > 0 && !activeSection) {
      setActiveSection(loadedSections[0].id);
    }
  }, []);

  // Save data
  useEffect(() => {
    if (sections.length > 0) storage.saveSections(sections);
  }, [sections]);

  useEffect(() => {
    if (notes.length > 0 || notes.length === 0) storage.saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    if (todoLists.length > 0 || todoLists.length === 0) storage.saveTodoLists(todoLists);
  }, [todoLists]);

  // Auto-save note content
  useEffect(() => {
    if (activeNote) {
      const timer = setTimeout(() => {
        const updatedNotes = notes.map((n) =>
          n.id === activeNote.id ? { ...activeNote, updatedAt: Date.now() } : n
        );
        setNotes(updatedNotes);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [activeNote?.content]);

  const createSection = () => {
    if (!newSectionName.trim()) {
      toast.error("Please enter a section name");
      return;
    }
    const newSection: Section = {
      id: Date.now().toString(),
      name: newSectionName,
      isLocked: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setSections([...sections, newSection]);
    setActiveSection(newSection.id);
    setNewSectionName("");
    setShowNewSection(false);
    toast.success("Section created!");
  };

  const createNote = () => {
    if (!activeSection) {
      toast.error("Please select a section first");
      return;
    }
    if (!newNoteTitle.trim()) {
      toast.error("Please enter a note title");
      return;
    }
    const newNote: Note = {
      id: Date.now().toString(),
      sectionId: activeSection,
      title: newNoteTitle,
      content: "",
      isLocked: false,
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([...notes, newNote]);
    setNewNoteTitle("");
    setShowNewNote(false);
    toast.success("Note created!");
  };

  const handleNoteClick = (note: Note) => {
    if (note.isLocked) {
      setPinModalConfig({
        mode: "verify",
        title: "Enter PIN",
        onSubmit: (pin) => {
          if (pin === note.pin) {
            setActiveNote(note);
            toast.success("Note unlocked!");
          } else {
            toast.error("Incorrect PIN");
          }
        },
      });
      setShowPinModal(true);
    } else {
      setActiveNote(note);
    }
  };

  const handleSectionClick = (sectionId: string) => {
    const section = sections.find((s) => s.id === sectionId);
    if (!section) return;

    if (section.isLocked) {
      setPinModalConfig({
        mode: "verify",
        title: "Enter PIN",
        onSubmit: (pin) => {
          if (pin === section.pin) {
            setActiveSection(sectionId);
            toast.success("Section unlocked!");
          } else {
            toast.error("Incorrect PIN");
          }
        },
      });
      setShowPinModal(true);
    } else {
      setActiveSection(sectionId);
    }
  };

  const handleSectionLock = (sectionId: string) => {
    setPinModalConfig({
      mode: "set",
      title: "Lock Section",
      onSubmit: (pin) => {
        const updatedSections = sections.map((s) =>
          s.id === sectionId ? { ...s, isLocked: true, pin } : s
        );
        setSections(updatedSections);
        toast.success("Section locked!");
      },
    });
    setShowPinModal(true);
  };

  const handleSectionUnlock = (sectionId: string) => {
    const section = sections.find((s) => s.id === sectionId);
    if (!section) return;

    setPinModalConfig({
      mode: "verify",
      title: "Enter PIN",
      onSubmit: (pin) => {
        if (pin === section.pin) {
          const updatedSections = sections.map((s) =>
            s.id === sectionId ? { ...s, isLocked: false, pin: undefined } : s
          );
          setSections(updatedSections);
          toast.success("Section unlocked!");
        } else {
          toast.error("Incorrect PIN");
        }
      },
    });
    setShowPinModal(true);
  };

  const handleNoteLock = (noteId: string) => {
    const note = notes.find((n) => n.id === noteId);
    if (!note) return;

    if (note.isLocked) {
      // Unlock note
      setPinModalConfig({
        mode: "verify",
        title: "Enter PIN",
        onSubmit: (pin) => {
          if (pin === note.pin) {
            const updatedNotes = notes.map((n) =>
              n.id === noteId ? { ...n, isLocked: false, pin: undefined } : n
            );
            setNotes(updatedNotes);
            if (activeNote?.id === noteId) {
              setActiveNote({ ...note, isLocked: false, pin: undefined });
            }
            toast.success("Note unlocked!");
          } else {
            toast.error("Incorrect PIN");
          }
        },
      });
    } else {
      // Lock note
      setPinModalConfig({
        mode: "set",
        title: "Lock Note",
        onSubmit: (pin) => {
          const updatedNotes = notes.map((n) =>
            n.id === noteId ? { ...n, isLocked: true, pin } : n
          );
          setNotes(updatedNotes);
          if (activeNote?.id === noteId) {
            setActiveNote(null);
          }
          toast.success("Note locked!");
        },
      });
    }
    setShowPinModal(true);
  };

  const deleteNote = (noteId: string) => {
    const note = notes.find((n) => n.id === noteId);
    if (note?.isLocked) {
      toast.error("Unlock note before deleting");
      return;
    }
    setNotes(notes.filter((n) => n.id !== noteId));
    if (activeNote?.id === noteId) setActiveNote(null);
    toast.success("Note deleted");
  };

  const deleteSection = (sectionId: string) => {
    setSections(sections.filter((s) => s.id !== sectionId));
    setNotes(notes.filter((n) => n.sectionId !== sectionId));
    if (activeSection === sectionId) setActiveSection(sections[0]?.id || null);
    toast.success("Section deleted");
  };

  const insertDrawing = (imageData: string) => {
    if (activeNote) {
      const img = `<img src="${imageData}" style="max-width: 100%; height: auto;" />`;
      setActiveNote({ ...activeNote, content: activeNote.content + img });
    }
  };

  const exportToPDF = async () => {
    if (!activeNote) return;
    
    const element = document.createElement("div");
    element.innerHTML = activeNote.content;
    element.style.padding = "20px";
    element.style.maxWidth = "800px";
    document.body.appendChild(element);

    const canvas = await html2canvas(element);
    document.body.removeChild(element);

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${activeNote.title}.pdf`);
    toast.success("Note exported as PDF!");
  };

  const handleFindHighlight = (query: string, currentIndex: number) => {
    if (!activeNote || !query) {
      setHighlightedContent("");
      return;
    }

    let content = activeNote.content;
    const regex = new RegExp(`(${query})`, "gi");
    let matchCount = 0;

    content = content.replace(regex, (match) => {
      matchCount++;
      const highlight =
        matchCount === currentIndex + 1
          ? `<mark style="background-color: #fbbf24;">${match}</mark>`
          : `<mark style="background-color: #fef08a;">${match}</mark>`;
      return highlight;
    });

    setHighlightedContent(content);
  };

  const filteredNotes = notes
    .filter((n) => n.sectionId === activeSection)
    .filter((n) => {
      const query = searchQuery.toLowerCase();
      const titleMatch = n.title.toLowerCase().includes(query);
      const contentText = n.content.replace(/<[^>]*>/g, "");
      const contentMatch = contentText.toLowerCase().includes(query);
      return titleMatch || contentMatch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date-created":
          return b.createdAt - a.createdAt;
        case "date-modified":
          return b.updatedAt - a.updatedAt;
        case "a-z":
          return a.title.localeCompare(b.title);
        case "z-a":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

  const getHighlightedContent = (content: string, query: string) => {
    if (!query.trim()) return content;
    const regex = new RegExp(`(${query})`, "gi");
    return content.replace(
      regex,
      `<mark style="background-color: #fef08a;">$1</mark>`
    );
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
            <StickyNote className="h-6 w-6" />
            MyNotes
          </h1>
          <div className="flex gap-2">
            <Button
              variant={view === "notes" ? "default" : "outline"}
              onClick={() => setView("notes")}
            >
              <StickyNote className="h-4 w-4 mr-2" />
              Notes
            </Button>
            <Button
              variant={view === "todos" ? "default" : "outline"}
              onClick={() => setView("todos")}
            >
              <ListTodo className="h-4 w-4 mr-2" />
              To-Do
            </Button>
          </div>
        </div>

        {view === "notes" && (
          <SectionTabs
            sections={sections}
            activeSection={activeSection}
            onSectionClick={handleSectionClick}
            onAddSection={() => setShowNewSection(true)}
            onLockSection={handleSectionLock}
            onUnlockSection={handleSectionUnlock}
            onRenameSection={(id) => {
              const name = prompt("Enter new section name:");
              if (name) {
                setSections(sections.map((s) => (s.id === id ? { ...s, name } : s)));
              }
            }}
            onDeleteSection={deleteSection}
          />
        )}
      </header>

      {/* Main Content */}
      {view === "todos" ? (
        <TodoListView lists={todoLists} onUpdate={setTodoLists} />
      ) : activeNote ? (
        <div className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => {
                setActiveNote(null);
                setShowFindInNote(false);
                setHighlightedContent("");
              }}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Notes
              </Button>
              <NoteMenu
                isLocked={activeNote.isLocked}
                onLock={() => handleNoteLock(activeNote.id)}
                onUnlock={() => handleNoteLock(activeNote.id)}
                onExportPDF={exportToPDF}
                onFind={() => setShowFindInNote(!showFindInNote)}
              />
            </div>

            {showFindInNote && (
              <FindInNote
                content={activeNote.content}
                onClose={() => {
                  setShowFindInNote(false);
                  setHighlightedContent("");
                }}
                onHighlight={handleFindHighlight}
              />
            )}

            <Input
              value={activeNote.title}
              onChange={(e) => setActiveNote({ ...activeNote, title: e.target.value })}
              className="text-2xl font-bold border-none focus-visible:ring-0 px-0"
              placeholder="Note title..."
            />

            {showFindInNote && highlightedContent ? (
              <div className="border rounded-lg bg-card p-4 prose max-w-none">
                <div dangerouslySetInnerHTML={{ __html: highlightedContent }} />
              </div>
            ) : (
              <NoteEditor
                content={activeNote.content}
                onChange={(content) => setActiveNote({ ...activeNote, content })}
                onInsertDrawing={() => setShowDrawing(true)}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                />
                {searchQuery && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => setSearchQuery("")}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-modified">Last Modified</SelectItem>
                  <SelectItem value="date-created">Date Created</SelectItem>
                  <SelectItem value="a-z">A-Z</SelectItem>
                  <SelectItem value="z-a">Z-A</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {activeSection && filteredNotes.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={{
                      ...note,
                      content: getHighlightedContent(note.content, searchQuery),
                    }}
                    onClick={() => handleNoteClick(note)}
                    onDelete={() => deleteNote(note.id)}
                    onToggleLock={() => handleNoteLock(note.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                {activeSection ? (
                  <>
                    <StickyNote className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No notes yet. Create one to get started!</p>
                  </>
                ) : (
                  <>
                    <StickyNote className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Create a section first to start adding notes</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      {view === "notes" && activeSection && !activeNote && (
        <Button
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
          size="icon"
          onClick={() => setShowNewNote(true)}
        >
          <Plus className="h-6 w-6" />
        </Button>
      )}

      {/* Dialogs */}
      <Dialog open={showNewSection} onOpenChange={setShowNewSection}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Section</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Input
              placeholder="Section name..."
              value={newSectionName}
              onChange={(e) => setNewSectionName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && createSection()}
              autoFocus
            />
            <Button onClick={createSection} className="w-full">
              Create Section
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showNewNote} onOpenChange={setShowNewNote}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Input
              placeholder="Note title..."
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && createNote()}
              autoFocus
            />
            <Button onClick={createNote} className="w-full">
              Create Note
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <DrawingCanvas open={showDrawing} onOpenChange={setShowDrawing} onSave={insertDrawing} />

      {pinModalConfig && (
        <PinModal
          open={showPinModal}
          onOpenChange={setShowPinModal}
          mode={pinModalConfig.mode}
          title={pinModalConfig.title}
          onSubmit={pinModalConfig.onSubmit}
        />
      )}
    </div>
  );
};

export default Index;
