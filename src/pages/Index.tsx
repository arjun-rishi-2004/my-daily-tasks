import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, CheckCircle2, Circle, ListTodo } from "lucide-react";
import TodoItem from "@/components/TodoItem";
import { AnimatePresence, motion } from "framer-motion";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

type Filter = "all" | "active" | "completed";

const Index = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: Date.now().toString(), text: trimmed, completed: false },
      ...prev,
    ]);
    setInput("");
  }, [input]);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  const filters: { key: Filter; label: string; icon: React.ReactNode }[] = [
    { key: "all", label: "All", icon: <ListTodo className="h-3.5 w-3.5" /> },
    { key: "active", label: "Active", icon: <Circle className="h-3.5 w-3.5" /> },
    { key: "completed", label: "Done", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="flex min-h-screen items-start justify-center px-4 pt-[12vh]">
      <div className="w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold tracking-tight">
            Today
          </h1>
          <p className="mt-1 text-muted-foreground">
            {activeCount === 0
              ? "Nothing to do — enjoy your day ✨"
              : `${activeCount} task${activeCount > 1 ? "s" : ""} remaining`}
          </p>
        </motion.div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTodo();
          }}
          className="mb-6 flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="h-11 flex-1 rounded-xl border-border bg-card text-sm shadow-sm placeholder:text-muted-foreground/60 focus-visible:ring-primary"
          />
          <Button
            type="submit"
            size="icon"
            className="h-11 w-11 shrink-0 rounded-xl bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </form>

        <div className="mb-4 flex gap-1 rounded-lg bg-muted p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                filter === f.key
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <AnimatePresence mode="popLayout">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                {...todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))}
          </AnimatePresence>
        </div>

        {todos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center text-muted-foreground"
          >
            <ListTodo className="mx-auto mb-3 h-10 w-10 opacity-30" />
            <p className="text-sm">Add your first task above</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Index;
