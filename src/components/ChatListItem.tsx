import Image from "next/image";
import { Pin, BellOff, Users } from "lucide-react";
import { Chat } from "@/types";

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export default function ChatListItem({ chat, isActive, onSelect }: ChatListItemProps) {
  return (
    <button
      onClick={() => onSelect(chat.id)}
      className={`flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-wa-bg-hover ${isActive ? "bg-wa-bg-active" : ""
        }`}
    >
      <div className="relative shrink-0">
        <Image
          src={chat.avatar}
          alt={chat.name}
          width={49}
          height={49}
          className="rounded-full object-cover"
        />
        {chat.isOnline && (
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-wa-bg-panel bg-wa-green-bright" />
        )}
      </div>

      <div className="min-w-0 flex-1 border-b border-wa-border pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            {chat.isGroup && <Users size={14} className="shrink-0 text-wa-text-secondary" />}
            <span className="truncate text-[16px] text-wa-text-primary">{chat.name}</span>
          </div>
          <span
            className={`shrink-0 text-xs ${chat.unreadCount > 0 ? "text-wa-unread" : "text-wa-text-time"
              }`}
          >
            {chat.lastMessageTime}
          </span>
        </div>

        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p
            className={`truncate text-[14px] ${chat.isTyping ? "text-wa-green-primary" : "text-wa-text-secondary"
              }`}
          >
            {chat.lastMessage}
          </p>

          <div className="flex shrink-0 items-center gap-1.5">
            {chat.isMuted && <BellOff size={14} className="text-wa-text-secondary" />}
            {chat.isPinned && <Pin size={13} className="text-wa-text-secondary" />}
            {chat.unreadCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-wa-unread px-1.5 text-[12px] font-semibold text-wa-bg-app">
                {chat.unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
