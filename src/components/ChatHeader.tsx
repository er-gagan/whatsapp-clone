import Image from "next/image";
import { Search, MoreVertical, Video, Phone, ArrowLeft } from "lucide-react";
import { Chat } from "@/types";

interface ChatHeaderProps {
  chat: Chat;
  onBack: () => void;
}

export default function ChatHeader({ chat, onBack }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-wa-border bg-wa-bg-panel-header px-4 py-2">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onBack}
          className="rounded-full p-1 text-wa-icon transition-colors hover:bg-wa-bg-hover md:hidden"
        >
          <ArrowLeft size={22} />
        </button>
        <Image
          src={chat.avatar}
          alt={chat.name}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-[16px] font-medium text-wa-text-primary">{chat.name}</p>
          <p className="truncate text-[13px] text-wa-text-secondary">
            {chat.isTyping ? (
              <span className="text-wa-green-primary">typing...</span>
            ) : chat.isGroup ? (
              "Aarav, Priya, Rohit and 4 others"
            ) : chat.isOnline ? (
              "online"
            ) : (
              "last seen today at 9:42 AM"
            )}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 text-wa-icon">
        <button className="rounded-full p-2 transition-colors hover:bg-wa-bg-hover" title="Video call">
          <Video size={20} />
        </button>
        <button className="rounded-full p-2 transition-colors hover:bg-wa-bg-hover" title="Voice call">
          <Phone size={19} />
        </button>
        <button className="rounded-full p-2 transition-colors hover:bg-wa-bg-hover" title="Search">
          <Search size={19} />
        </button>
        <button className="rounded-full p-2 transition-colors hover:bg-wa-bg-hover" title="Menu">
          <MoreVertical size={20} />
        </button>
      </div>
    </div>
  );
}
