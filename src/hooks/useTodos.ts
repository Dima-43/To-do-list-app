import { useEffect, useMemo, useState } from "react";
import type { Todo } from "../types/todo";
import { load, save } from "../utils/storage";

//runs once to read from localStorage
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(
    () => load<Todo[]>([]) //read once on mount
  ); //If nothing saved, fallback is []

  // persist on change
  //useEffect runs every time todos changes, saving the new list
  useEffect(() => {
    save(todos); //write on every change
  }, [todos]);


  //Actions (CRUD)
  //Adds new item at the top
  function addTodo(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      text: trimmed,
      done: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  //Toggle done , returns a new array; flips done for the matching item
  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }


  //Filters out the item by id.
  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id: string, text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  }

  function clearAll() {
    setTodos([]);
  }


  //Without useMemo – new object EVERY render
  //With useMemo – same object until `todos` actually changes
  const value = useMemo(
    () => ({ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearAll }),
    [todos]
  );

  return value;
}
