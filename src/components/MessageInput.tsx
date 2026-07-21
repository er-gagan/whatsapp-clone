"use client";

import { useState, FormEvent } from "react";
import { Smile, Paperclip, Mic, SendHorizontal } from "lucide-react";

interface MessageInputProps {
  onSend: (text: string) => void;
}

export default function MessageInput({ onSend }: MessageInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 border-t border-wa-border bg-wa-bg-panel-header px-3 py-2 sm:px-4"
    >
      <button
        type="button"
        className="mb-1.5 shrink-0 rounded-full p-1 text-wa-icon transition-colors hover:bg-wa-bg-hover"
        title="Emoji"
      >
        <Smile size={24} />
      </button>
      <button
        type="button"
        className="mb-1.5 shrink-0 rounded-full p-1 text-wa-icon transition-colors hover:bg-wa-bg-hover"
        title="Attach"
      >
        <Paperclip size={22} />
      </button>

      <div className="flex-1 rounded-lg bg-wa-bg-input px-3 py-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type a message"
          className="w-full bg-transparent text-[15px] text-wa-text-primary placeholder:text-wa-text-secondary focus:outline-none"
        />
      </div>

      {text.trim() ? (
        <button
          type="submit"
          className="mb-1.5 shrink-0 rounded-full p-1 text-wa-icon transition-colors hover:bg-wa-bg-hover"
          title="Send"
        >
          <SendHorizontal size={22} />
        </button>
      ) : (
        <button
          type="button"
          className="mb-1.5 shrink-0 rounded-full p-1 text-wa-icon transition-colors hover:bg-wa-bg-hover"
          title="Voice message"
        >
          <Mic size={22} />
        </button>
      )}
    </form>
  );
}
