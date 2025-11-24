import { Section } from "@/types";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Folder, 
  Plus, 
  Lock, 
  Unlock, 
  Edit, 
  Trash2,
  StickyNote
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface AppSidebarProps {
  sections: Section[];
  activeSection: string | null;
  onSectionClick: (id: string) => void;
  onAddSection: () => void;
  onLockSection: (id: string) => void;
  onUnlockSection: (id: string) => void;
  onRenameSection: (id: string) => void;
  onDeleteSection: (id: string) => void;
}

export const AppSidebar = ({
  sections,
  activeSection,
  onSectionClick,
  onAddSection,
  onLockSection,
  onUnlockSection,
  onRenameSection,
  onDeleteSection,
}: AppSidebarProps) => {
  return (
    <div className="w-64 h-full border-r bg-sidebar flex flex-col">
      {/* Sidebar Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <StickyNote className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-sidebar-foreground">NotesApp</h2>
            <p className="text-xs text-muted-foreground">Organize & Create</p>
          </div>
        </div>
        <Button onClick={onAddSection} className="w-full" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          New Section
        </Button>
      </div>

      {/* Sections List */}
      <ScrollArea className="flex-1 px-2 py-2">
        <div className="space-y-1">
          {sections.map((section) => (
            <div
              key={section.id}
              className={cn(
                "group relative rounded-lg transition-all duration-200",
                activeSection === section.id
                  ? "bg-sidebar-accent shadow-sm"
                  : "hover:bg-sidebar-accent/50"
              )}
            >
              <button
                onClick={() => onSectionClick(section.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left"
              >
                <Folder
                  className={cn(
                    "h-4 w-4 transition-colors",
                    activeSection === section.id
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "flex-1 text-sm font-medium truncate",
                    activeSection === section.id
                      ? "text-sidebar-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {section.name}
                </span>
                {section.isLocked && (
                  <Lock className="h-3 w-3 text-muted-foreground" />
                )}
              </button>

              {/* Section Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7"
                  >
                    <span className="sr-only">More options</span>
                    <div className="flex gap-0.5">
                      <div className="h-1 w-1 rounded-full bg-current" />
                      <div className="h-1 w-1 rounded-full bg-current" />
                      <div className="h-1 w-1 rounded-full bg-current" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onRenameSection(section.id)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Rename
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      section.isLocked
                        ? onUnlockSection(section.id)
                        : onLockSection(section.id)
                    }
                  >
                    {section.isLocked ? (
                      <>
                        <Unlock className="h-4 w-4 mr-2" />
                        Unlock
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 mr-2" />
                        Lock
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onDeleteSection(section.id)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
