"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { MessageSquarePlus, MoreVertical, Search, CircleUserRound } from "lucide-react";
import { Chat } from "@/types";
import ChatListItem from "./ChatListItem";

interface SidebarProps {
  chats: Chat[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
}

type FilterKey = "all" | "unread" | "groups";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "groups", label: "Groups" }
];

export default function Sidebar({ chats, activeChatId, onSelectChat }: SidebarProps) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredChats = useMemo(() => {
    return chats
      .filter((chat) => chat.name.toLowerCase().includes(query.toLowerCase()))
      .filter((chat) => {
        if (activeFilter === "unread") return chat.unreadCount > 0;
        if (activeFilter === "groups") return chat.isGroup;
        return true;
      })
      .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
  }, [chats, query, activeFilter]);

  return (
    <div className="flex h-full w-full flex-col bg-wa-bg-panel">
      <div className="flex items-center justify-between px-4 py-2.5">
        <button className="rounded-full p-1 transition-colors hover:bg-wa-bg-hover">
          <CircleUserRound size={38} className="text-wa-icon" strokeWidth={1.5} />
        </button>
        <div className="flex items-center gap-1">
          <button
            title="New chat"
            className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover"
          >
            <MessageSquarePlus size={22} />
          </button>
          <button
            title="Menu"
            className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover"
          >
            <MoreVertical size={22} />
          </button>
        </div>
      </div>

      <div className="px-3 pb-2 pt-1">
        <div className="flex items-center gap-3 rounded-lg bg-wa-bg-input px-3 py-1.5">
          <Search size={16} className="shrink-0 text-wa-text-secondary" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search or start a new chat"
            className="w-full bg-transparent text-[15px] text-wa-text-primary placeholder:text-wa-text-secondary focus:outline-none"
          />
        </div>
      </div>

      <div className="flex gap-2 px-3 pb-2">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={`rounded-full cursor-pointer px-3 py-1 text-[13px] font-medium transition-colors ${activeFilter === filter.key
              ? "bg-wa-green-primary/20 text-wa-green-primary"
              : "bg-wa-bg-input text-wa-text-secondary hover:bg-wa-bg-hover"
              }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredChats.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
            <p className="text-sm text-wa-text-secondary">No chats found</p>
          </div>
        ) : (
          filteredChats.map((chat) => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === activeChatId}
              onSelect={onSelectChat}
            />
          ))
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-wa-border px-4 py-3">
        <Image
          src="https://i.pravatar.cc/150?img=68"
          alt="My profile"
          width={36}
          height={36}
          className="rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-wa-text-primary">You</p>
          <p className="truncate text-xs text-wa-text-secondary">Online</p>
        </div>
      </div>
    </div>
  );
}
