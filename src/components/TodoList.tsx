import { Card, CardBody } from "@heroui/react";
import TodoItem from "./TodoItem";
import type { Todo } from "../types/todo";

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: Props) {
  if (todos.length === 0) {
    return (
      <Card>
        <CardBody className="text-sm text-gray-500">
          No tasks yet — add your first one above.
        </CardBody>
      </Card>
    );
  }

  return (
    <div>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
