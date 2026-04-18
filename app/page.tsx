"use client";
import { useEffect, useState } from "react";

type Task = { title: string; done: boolean };

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((r) => r.json())
      .then((titles: string[]) =>
        setTasks(titles.map((title) => ({ title, done: false })))
      );
  }, []);

  async function addTask() {
    if (!text.trim()) return;
    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title: text }),
    });
    setTasks([...tasks, { title: text, done: false }]);
    setText("");
  }

  function toggle(i: number) {
    setTasks(tasks.map((t, idx) => (idx === i ? { ...t, done: !t.done } : t)));
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          My Tasks
        </h1>

        <div className="mb-6 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Write your project README"
            className="flex-1 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-50 dark:focus:ring-zinc-50/10"
          />
          <button
            onClick={addTask}
            className="rounded-md bg-zinc-900 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.map((t, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-md border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(i)}
                className="h-5 w-5 cursor-pointer accent-sky-500"
              />
              <span
                className={
                  t.done
                    ? "italic text-zinc-400 dark:text-zinc-500"
                    : "text-zinc-900 dark:text-zinc-50"
                }
              >
                {t.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
