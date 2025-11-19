import { useState } from "react";
import { TodoList, Todo } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, ListTodo } from "lucide-react";
import { toast } from "sonner";

interface TodoListViewProps {
  lists: TodoList[];
  onUpdate: (lists: TodoList[]) => void;
}

export const TodoListView = ({ lists, onUpdate }: TodoListViewProps) => {
  const [newListName, setNewListName] = useState("");
  const [newTodoText, setNewTodoText] = useState("");

  const addList = () => {
    if (!newListName.trim()) {
      toast.error("Please enter a list name");
      return;
    }
    const newList: TodoList = {
      id: Date.now().toString(),
      name: newListName,
      todos: [],
      createdAt: Date.now(),
    };
    onUpdate([...lists, newList]);
    setNewListName("");
    toast.success("List created!");
  };

  const addTodo = (listId: string) => {
    if (!newTodoText.trim()) {
      toast.error("Please enter a task");
      return;
    }
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: newTodoText,
      completed: false,
      priority: "medium",
      createdAt: Date.now(),
    };
    const updatedLists = lists.map((list) =>
      list.id === listId ? { ...list, todos: [...list.todos, newTodo] } : list
    );
    onUpdate(updatedLists);
    setNewTodoText("");
    toast.success("Task added!");
  };

  const toggleTodo = (listId: string, todoId: string) => {
    const updatedLists = lists.map((list) =>
      list.id === listId
        ? {
            ...list,
            todos: list.todos.map((todo) =>
              todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
            ),
          }
        : list
    );
    onUpdate(updatedLists);
  };

  const deleteTodo = (listId: string, todoId: string) => {
    const updatedLists = lists.map((list) =>
      list.id === listId
        ? { ...list, todos: list.todos.filter((todo) => todo.id !== todoId) }
        : list
    );
    onUpdate(updatedLists);
    toast.success("Task deleted");
  };

  const deleteList = (listId: string) => {
    onUpdate(lists.filter((list) => list.id !== listId));
    toast.success("List deleted");
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ListTodo className="h-6 w-6 text-primary" />
          To-Do Lists
        </h2>
      </div>

      <Card className="p-4">
        <div className="flex gap-2">
          <Input
            placeholder="New list name..."
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addList()}
          />
          <Button onClick={addList}>
            <Plus className="h-4 w-4 mr-2" />
            Add List
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lists.map((list) => (
          <Card key={list.id} className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{list.name}</h3>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => deleteList(list.id)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {list.todos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-2 p-2 rounded hover:bg-muted/50"
                >
                  <Checkbox
                    checked={todo.completed}
                    onCheckedChange={() => toggleTodo(list.id, todo.id)}
                  />
                  <span
                    className={`flex-1 text-sm ${
                      todo.completed ? "line-through text-muted-foreground" : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteTodo(list.id, todo.id)}
                    className="h-6 w-6"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="New task..."
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTodo(list.id)}
                className="text-sm"
              />
              <Button size="sm" onClick={() => addTodo(list.id)}>
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            <div className="text-xs text-muted-foreground">
              {list.todos.filter((t) => t.completed).length} / {list.todos.length} completed
            </div>
          </Card>
        ))}
      </div>

      {lists.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <ListTodo className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No to-do lists yet. Create one to get started!</p>
        </div>
      )}
    </div>
  );
};
