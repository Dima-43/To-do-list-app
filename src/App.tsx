import { Card, CardBody } from "@heroui/react"; //Card is a styled container (padding, border, shadow) - CardBody is the content area inside a Card
import TodoForm from "./components/TodoForm"; //TodoForm: the add/clear controls
import TodoList from "./components/TodoList";//TodoList: renders all tasks (each task is a TodoItem inside it)
import { useTodos } from "./hooks/useTodos"; //holds all to-do logic: array of todos (state), functions for add / toggle / edit / delete / clear, handles localStorage persistence internally

export default function App() {
  const {
    todos, //current array of tasks
    addTodo, //creates a new task
    toggleTodo, //marks done/undone
    deleteTodo,
    editTodo, //updates the text
    clearAll, //removes everything
  } = useTodos();

  return (
    <div className="min-h-screen bg-cyan-50">
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight text-center">To-Do List</h1>

        <Card className="mb-6">
          <CardBody>
            <TodoForm onAdd={addTodo} onClearAll={clearAll} />
          </CardBody>
        </Card>

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </main>
    </div>
  );
}
