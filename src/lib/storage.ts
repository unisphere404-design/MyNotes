import { Section, Note, TodoList } from "@/types";

const STORAGE_KEYS = {
  SECTIONS: "notes-app-sections",
  NOTES: "notes-app-notes",
  TODO_LISTS: "notes-app-todo-lists",
};

export const storage = {
  getSections(): Section[] {
    const data = localStorage.getItem(STORAGE_KEYS.SECTIONS);
    return data ? JSON.parse(data) : [];
  },

  saveSections(sections: Section[]): void {
    localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(sections));
  },

  getNotes(): Note[] {
    const data = localStorage.getItem(STORAGE_KEYS.NOTES);
    return data ? JSON.parse(data) : [];
  },

  saveNotes(notes: Note[]): void {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  },

  getTodoLists(): TodoList[] {
    const data = localStorage.getItem(STORAGE_KEYS.TODO_LISTS);
    return data ? JSON.parse(data) : [];
  },

  saveTodoLists(lists: TodoList[]): void {
    localStorage.setItem(STORAGE_KEYS.TODO_LISTS, JSON.stringify(lists));
  },
};
