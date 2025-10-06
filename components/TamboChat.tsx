"use client";

import { useTamboThreadInput, useTamboThread } from "@tambo-ai/react";

export function TamboChat() {
  const { value, setValue, submit, isPending } = useTamboThreadInput();
  const { thread } = useTamboThread();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      await submit();
    }
  };

  const messages = thread?.messages ?? [];

  // Log messages for debugging
  console.log("Thread messages:", messages);

  const getMessageText = (content: any): string => {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
      return content
        .map((part) => {
          if (part.type === "text") return part.text;
          return "";
        })
        .join("");
    }
    if (content?.type === "text") return content.text;
    return "";
  };

  return (
    <div className="flex flex-col gap-4 border rounded-lg p-4 bg-white">
      <h3 className="text-lg font-semibold">Tambo Chat</h3>

      {/* Messages display */}
      <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-sm text-gray-600">
            Type a message to interact with the components above
          </p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-2 rounded text-sm ${
                msg.role === "user"
                  ? "bg-blue-500 text-white ml-auto max-w-[80%]"
                  : "bg-gray-200 mr-auto max-w-[80%]"
              }`}
            >
              {getMessageText(msg.content)}
            </div>
          ))
        )}
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a message... (e.g., 'Make the note blue')"
          disabled={isPending}
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          type="submit"
          disabled={isPending || !value.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
