"use client";

import {useEffect, useState} from "react";
import { withInteractable } from "@tambo-ai/react";
import { z } from "zod";
import { TamboChat } from "@/components/TamboChat";

function Note({ title, content, color }: { title: string; content: string; color?: string }) {
  const [currentColor, setCurrentColor] = useState(color);

  useEffect(() => setCurrentColor(color), [color]);

  console.log("🎨 Note rendering with color:", currentColor);

  return (
    <div className={`note note-${currentColor} p-4 rounded border mb-4`}>
      <h3 className="font-bold">{title}</h3>
      <p>{content}</p>
      <div className="text-xs text-gray-500 mt-2">Color: {currentColor}</div>
    </div>
  );
}


const InteractableNote = withInteractable(Note, {
  componentName: "Note",
  description:
    "A simple note component that can display title and content with different colors",
  propsSchema: z.object({
    title: z.string(),
    content: z.string(),
    color: z.enum(["white", "yellow", "blue", "green"]).optional(),
  }),
});


function Counter({ count, label }: { count: number; label: string }) {
  const [value, setValue] = useState(count);

  useEffect(() => setValue(count), [count]);

  console.log("🔢 Counter rendering with count:", value);

  return (
    <div className="counter p-4 border rounded mb-4">
      <span className="text-lg">
        {label}: <strong>{value}</strong>
      </span>
    </div>
  );
}

const InteractableCounter = withInteractable(Counter, {
  componentName: "Counter",
  description: "A simple counter that displays a label and count value",
  propsSchema: z.object({
    count: z.number(),
    label: z.string(),
  }),
});


export default function Page() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Tambo Interactable Components Test</h1>

      <style jsx global>{`
        .note-white { background-color: white; }
        .note-yellow { background-color: #fef3c7; }
        .note-blue { background-color: #dbeafe; }
        .note-green { background-color: #d1fae5; }
      `}</style>

      <InteractableNote
        title="Welcome"
        content="This is a simple note that Tambo can update!"
        color="yellow"
      />
      <InteractableCounter count={42} label="Items" />
      <TamboChat />
    </div>
  );
}
