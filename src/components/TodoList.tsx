"use client";

import { useState, useEffect } from "react";
import { Todo } from "@/types/todo";
import { motion, AnimatePresence } from "framer-motion";
import { TodoForm } from "./TodoForm";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  // Use state to avoid hydration mismatch if doing any client-only rendering
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
    const saved = localStorage.getItem("todos");
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse todos:", err);
      }
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isClient]);

  const handleAddTodo = (newTodo: Omit<Todo, "id" | "createdAt">) => {
    const todo: Todo = {
      ...newTodo,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setTodos((prev) => [todo, ...prev]);
  };

  const handleToggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
      )
    );
  };

  const handleToggleFavorite = (id: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isFavorite: !t.isFavorite } : t
      )
    );
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  if (!isClient) {
    return <div className="animate-pulse flex gap-4 w-full h-[300px] bg-zinc-900/50 rounded-3xl" />;
  }

  // Sort todos by deadline ascending
  const sortedTodos = [...todos].sort((a, b) => {
    if (a.deadline && b.deadline) {
      return a.deadline - b.deadline;
    }
    if (a.deadline) return -1;
    if (b.deadline) return 1;
    return b.createdAt - a.createdAt;
  });

  return (
    <div className="max-w-6xl mx-auto w-full px-4">
      <div className="max-w-3xl mx-auto mb-10">
        <TodoForm onAdd={handleAddTodo} />
      </div>

      {todos.length === 0 ? (
        <div className="text-center py-20 text-zinc-500 border-2 border-dashed border-zinc-800 bg-[#0a0a0a]">
          <p className="font-bold text-xl uppercase tracking-widest text-zinc-400">Belum Ada Catatan</p>
          <p className="text-sm mt-2 font-mono">Tambahkan di atas untuk mulai memantau pekerjaan Anda.</p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          <AnimatePresence mode="popLayout">
            {sortedTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleComplete={handleToggleComplete}
                onToggleFavorite={handleToggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
