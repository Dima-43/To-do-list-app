/*
the top form
where the user:
- types a task
- clicks Add (or presses Enter) to create it
- clicks Clear to remove all tasks

It doesn’t store the whole list—only the input value.
The actual list state/persistence lives in the useTodos hook.
*/

import { useState } from "react";
import { Button, Input } from "@heroui/react"; //Button, Input are Hero UI components

interface Props {
  onAdd: (text: string) => void; //called when the form is submitted
  onClearAll: () => void; //called when the user clicks Clear
}

export default function TodoForm({ onAdd, onClearAll }: Props) {
  const [text, setText] = useState(""); //the text in the input

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onAdd(text);
    setText(""); //Clears the input afterward by resetting text to ""
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-3" >
      <Input
        aria-label="New task"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" radius="sm" className="bg-cyan-200 hover:bg-cyan-300 text-black">
        Add
      </Button>

      <Button
        type="button"
        //variant="flat"
        radius="sm"
        className="bg-cyan-200 hover:bg-cyan-300 text-black"
        onPress={onClearAll}
      >
        Clear
      </Button>
    </form>
  );
}
