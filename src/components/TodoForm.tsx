"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Todo } from "@/types/todo";

interface TodoFormProps {
  onAdd: (todo: Omit<Todo, "id" | "createdAt">) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      isCompleted: false,
      isFavorite: false,
      deadline: deadline ? new Date(deadline).getTime() : undefined,
    });
    
    setTitle("");
    setDescription("");
    setDeadline("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-10 w-full bg-[#0a0a0a] p-6 border-2 border-zinc-800 relative group overflow-hidden">
      {/* Decorative brutalist corner */}
      <div className="absolute top-0 right-0 w-8 h-8 border-b-2 border-l-2 border-zinc-800 bg-zinc-900 translate-x-4 -translate-y-4 group-hover:bg-lime-400 group-hover:border-lime-400 transition-colors duration-500 rotate-45" />

      <div className="flex flex-col gap-5 relative z-10">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tugas apa yang harus diselesaikan?"
          className="w-full bg-transparent border-b-2 border-zinc-800 pb-3 text-xl font-bold text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-lime-400 transition-colors uppercase tracking-wide"
          maxLength={60}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tambahkan detail (opsional)..."
            className="w-full bg-zinc-900 p-4 border border-zinc-800 focus:outline-none focus:border-lime-400 transition-colors resize-none text-zinc-300 min-h-[100px] text-sm"
            maxLength={200}
          />
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              Tenggat Waktu / Deadline
            </label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 p-3 h-[50px] text-zinc-300 focus:outline-none focus:border-lime-400 focus:text-lime-400 transition-colors text-sm font-mono"
            />
            
            <div className="mt-auto flex justify-end">
              <button
                type="submit"
                disabled={!title.trim()}
                className="flex items-center gap-2 bg-lime-400 disabled:opacity-30 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[7px_7px_0px_#27272a] text-black px-6 h-[50px] font-bold uppercase tracking-wider transition-all border-2 border-lime-400 hover:bg-lime-300 shadow-[7px_7px_0px_#27272a] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[5px_5px_0px_#27272a] active:translate-x-[7px] active:translate-y-[7px] active:shadow-none w-full md:w-auto justify-center"
              >
                <Plus size={20} strokeWidth={3} />
                <span>Tambahkan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
