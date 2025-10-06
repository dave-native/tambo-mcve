"use client";

import { withInteractable } from "@tambo-ai/react";
import { z } from "zod";
import { TamboChat } from "@/components/TamboChat";

// Your existing component
function Note({ title, content, color = "white" }: { title: string; content: string; color?: string }) {
  console.log("🎨 Note rendering with color:", color);

  return (
    <div className={`note note-${color} p-4 rounded border mb-4`}>
      <h3 className="font-bold">{title}</h3>
      <p>{content}</p>
      <div className="text-xs text-gray-500 mt-2">Color: {color}</div>
    </div>
  );
}

// Make it interactable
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

// Another simple component
function Counter({ count, label }: { count: number; label: string }) {
  console.log("🔢 Counter rendering with count:", count);

  return (
    <div className="counter p-4 border rounded mb-4">
      <span className="text-lg">
        {label}: <strong>{count}</strong>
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

// Place both components in your app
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
