import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ id, text, completed, onToggle, onDelete }: TodoItemProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="group flex items-center gap-3 rounded-lg border border-transparent bg-card px-4 py-3 transition-all hover:border-border hover:shadow-sm"
    >
      <Checkbox
        checked={completed}
        onCheckedChange={() => onToggle(id)}
        className="h-5 w-5 rounded-full border-2 border-muted-foreground/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
      />
      <span
        className={cn(
          "flex-1 text-sm transition-all duration-200",
          completed && "text-muted-foreground line-through"
        )}
      >
        {text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(id)}
        className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </motion.div>
  );
};

export default TodoItem;
