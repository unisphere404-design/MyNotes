export interface Section {
  id: string;
  name: string;
  isLocked: boolean;
  pin?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  sectionId: string;
  title: string;
  content: string;
  isLocked: boolean;
  pin?: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: number;
  createdAt: number;
}

export interface TodoList {
  id: string;
  name: string;
  todos: Todo[];
  createdAt: number;
}

export type SortOption = "date-created" | "date-modified" | "a-z" | "z-a";
