"use client";

import { Todo } from "@/types/todo";
import { motion } from "framer-motion";
import { Check, Clock, Star, Trash2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({
  todo,
  onToggleComplete,
  onToggleFavorite,
  onDelete,
}: TodoItemProps) {
  // eslint-disable-next-line react-hooks/purity
  const isOverdue = todo.deadline && !todo.isCompleted && todo.deadline < Date.now();

  const formattedDeadline = todo.deadline 
    ? new Intl.DateTimeFormat("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(todo.deadline))
    : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        "group relative flex flex-col p-6 min-h-[220px] transition-all bg-[#0a0a0a]",
        isOverdue ? "border-2 border-rose-500 animate-pulse shadow-[0px_0px_15px_#e11d48]" : "border-2 border-zinc-800",
        todo.isCompleted
          ? "opacity-60 grayscale"
          : "hover:-translate-y-1 hover:border-lime-400 shadow-[5px_5px_0_0_#27272a] hover:shadow-[8px_8px_0_0_#a3e635]"
      )}
    >
      {/* Decorative Corner Element */}
      <div className={cn(
        "absolute top-0 right-0 w-6 h-6 border-b-2 border-l-2 bg-[#0a0a0a] translate-x-3 -translate-y-3 rotate-45 transition-colors",
        isOverdue ? "border-rose-500 bg-rose-500" : "border-zinc-800 group-hover:border-lime-400 group-hover:bg-lime-400"
      )} />

      {/* Top Bar: Checkbox & Actions */}
      <div className="flex items-start justify-between w-full mb-4">
        <button
          onClick={() => onToggleComplete(todo.id)}
          className={cn(
            "flex-shrink-0 w-8 h-8 flex items-center justify-center transition-all border-2 rounded-none cursor-pointer",
            todo.isCompleted
              ? "bg-zinc-700 border-zinc-700 text-black"
              : isOverdue 
                ? "border-rose-500 hover:bg-rose-500/20 text-transparent"
                : "border-zinc-600 hover:border-lime-400 hover:bg-lime-400/20 text-transparent"
          )}
        >
          <Check size={18} strokeWidth={4} />
        </button>

        <div className="flex flex-col gap-2 items-end">
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity focus-within:opacity-100">
            <button
              onClick={() => onToggleFavorite(todo.id)}
              className={cn(
                "p-2 transition-all border-2",
                todo.isFavorite
                  ? "text-black bg-lime-400 border-lime-400 shadow-[3px_3px_0_0_#27272a]"
                  : "text-zinc-500 border-transparent hover:border-zinc-600 hover:text-lime-400"
              )}
            >
              <Star size={16} fill={todo.isFavorite ? "currentColor" : "none"} strokeWidth={2.5}/>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-zinc-500 border-2 border-transparent hover:border-rose-500 hover:text-rose-500 transition-all font-bold"
            >
              <Trash2 size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col w-full mb-4">
        <h3
          className={cn(
            "text-xl font-bold uppercase tracking-wide break-words transition-colors mb-2",
            todo.isCompleted ? "text-zinc-500 line-through decoration-2" : "text-zinc-100",
            isOverdue && !todo.isCompleted ? "text-rose-400" : ""
          )}
        >
          {todo.title}
        </h3>
        {todo.description && (
          <p
            className={cn(
               "text-sm whitespace-pre-wrap break-words transition-colors leading-relaxed line-clamp-3",
               todo.isCompleted ? "text-zinc-600 line-through" : "text-zinc-400"
            )}
          >
            {todo.description}
          </p>
        )}
      </div>

      {/* Footer: Deadline */}
      {formattedDeadline && (
        <div className={cn(
          "mt-auto flex items-center gap-2 pt-4 border-t-2 border-zinc-800 text-xs font-mono font-bold tracking-widest uppercase transition-colors",
          isOverdue && !todo.isCompleted ? "text-rose-500 border-rose-500/50" : "text-zinc-500 group-hover:text-lime-400 group-hover:border-lime-400/50"
        )}>
          <Clock size={14} strokeWidth={2.5} />
          <span>{isOverdue && !todo.isCompleted ? "TERLAMBAT: " : ""}{formattedDeadline}</span>
        </div>
      )}
    </motion.div>
  );
}
