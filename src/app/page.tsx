"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import EmptyState from "@/components/EmptyState";
import { chats, messagesByChat } from "@/data/mockData";

export default function Home() {
  const [activeChatId, setActiveChatId] = useState<string>("");
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setShowChatOnMobile(true);
  };

  const handleBack = () => {
    setShowChatOnMobile(false);
  };

  return (
    <main className="flex h-dvh w-full items-center justify-center bg-wa-bg-app p-0 md:p-4">
      <div className="flex h-full w-full max-w-[1600px] overflow-hidden bg-wa-bg-panel md:h-[95vh] md:rounded-lg md:shadow-2xl">
        <div
          className={`h-full w-full shrink-0 border-r border-wa-border md:w-100 lg:w-105 ${showChatOnMobile ? "hidden md:block" : "block"
            }`}
        >
          <Sidebar chats={chats} activeChatId={activeChatId} onSelectChat={handleSelectChat} />
        </div>

        <div className={`h-full w-full flex-1 ${showChatOnMobile ? "block" : "hidden md:block"}`}>
          {activeChat ? (
            <ChatWindow
              chat={activeChat}
              initialMessages={messagesByChat[activeChat.id] ?? []}
              onBack={handleBack}
            />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </main>
  );
}
