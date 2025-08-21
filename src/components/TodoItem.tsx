import { useState } from "react";
import { Card, CardBody, Button, Input, Checkbox } from "@heroui/react";
import type { Todo } from "../types/todo";
import { Check, Edit, Trash2, Save, X } from "lucide-react";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  function saveEdit() {
    onEdit(todo.id, value);
    setIsEditing(false);
  }

  return (
    <Card className="mb-3">
      <CardBody className="flex items-center gap-3">
        <Checkbox
          isSelected={todo.done}
          onValueChange={() => onToggle(todo.id)}
          aria-label={todo.done ? "Mark as not done" : "Mark as done"}
        >
          {/* empty label; visual checkbox only */}
        </Checkbox>

        {isEditing ? (
          <Input
            value={value}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") {
                setValue(todo.text);
                setIsEditing(false);
              }
            }}
          />
        ) : (
          <span
            className={`flex-1 text-base ${
              todo.done ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {todo.text}
          </span>
        )}

        {isEditing ? (
          <>
            <Button isIconOnly onPress={saveEdit} aria-label="Save">
              <Save size={18} />
            </Button>
            <Button
              isIconOnly
              variant="flat"
              onPress={() => {
                setValue(todo.text);
                setIsEditing(false);
              }}
              aria-label="Cancel"
            >
              <X size={18} />
            </Button>
          </>
        ) : (
          <>
            <Button
              isIconOnly
              variant="flat"
              onPress={() => onToggle(todo.id)}
              aria-label="Toggle"
              title="Toggle done"
            >
              <Check size={18} />
            </Button>
            <Button
              isIconOnly
              variant="flat"
              onPress={() => setIsEditing(true)}
              aria-label="Edit"
              title="Edit"
            >
              <Edit size={18} />
            </Button>
            <Button
              isIconOnly
              color="danger"
              variant="flat"
              onPress={() => onDelete(todo.id)}
              aria-label="Delete"
              title="Delete"
            >
              <Trash2 size={18} />
            </Button>
          </>
        )}
      </CardBody>
    </Card>
  );
}
