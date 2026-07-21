"use client";

import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { Chat, Message } from "@/types";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import TypingBubble from "./TypingBubble";

interface ChatWindowProps {
  chat: Chat;
  initialMessages: Message[];
  onBack: () => void;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export default function ChatWindow({ chat, initialMessages, onBack }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [peerTyping, setPeerTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages, chat.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, peerTyping]);

  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: `local-${Date.now()}`,
      chatId: chat.id,
      senderId: "me",
      text,
      timestamp: formatTime(new Date()),
      status: "sent",
      isOutgoing: true
    };

    setMessages((prev) => [...prev, newMessage]);

    setTimeout(() => setPeerTyping(true), 700);
    setTimeout(() => {
      setPeerTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          chatId: chat.id,
          senderId: chat.id,
          text: "Theek hai, samajh gaya 👍",
          timestamp: formatTime(new Date()),
          status: "delivered",
          isOutgoing: false
        }
      ]);
    }, 2400);
  };

  return (
    <div className="flex h-full flex-1 flex-col">
      <ChatHeader chat={chat} onBack={onBack} />

      <div className="chat-bg-pattern flex-1 overflow-y-auto py-3">
        <div className="mx-auto mb-3 w-fit rounded-md bg-wa-bg-panel px-3 py-1.5 text-center text-[12.5px] text-wa-text-secondary shadow-sm">
          <span className="inline-flex items-center gap-1.5">
            <Lock size={11} />
            Messages are end-to-end encrypted. No one outside this chat can read them.
          </span>
        </div>

        <div className="flex flex-col gap-0.5">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {peerTyping && <TypingBubble />}
        </div>
        <div ref={bottomRef} />
      </div>

      <MessageInput onSend={handleSend} />
    </div>
  );
}
