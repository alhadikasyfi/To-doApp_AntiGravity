import { TodoList } from "@/components/TodoList";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto w-full space-y-2 text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
          Daftar Tugas
        </h1>
        <p className="text-zinc-400 text-lg">
          Data tersimpan secara lokal di browser Anda.
        </p>
      </div>
      
      <TodoList />
    </main>
  );
}
