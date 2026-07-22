import Image from "next/image";
import { Search, MoreVertical, Phone, Video, ArrowUpRight, ArrowDownLeft, PhoneCall } from "lucide-react";
import { CallLog } from "@/types";

interface CallsPanelProps {
  calls: CallLog[];
}

export default function CallsPanel({ calls }: CallsPanelProps) {
  return (
    <div className="flex h-full w-full flex-col bg-wa-bg-panel">
      <div className="flex items-center justify-between px-4 py-2.5">
        <h1 className="text-[19px] font-medium text-wa-text-primary">Calls</h1>
        <div className="flex items-center gap-1">
          <button className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover">
            <Search size={20} />
          </button>
          <button className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <button className="flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-wa-bg-hover">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-wa-green-primary/15 text-wa-green-primary">
          <PhoneCall size={20} />
        </span>
        <span className="text-[15px] font-medium text-wa-green-primary">Add new call</span>
      </button>

      <p className="px-4 pb-1 pt-2 text-[13px] font-medium text-wa-text-secondary">Recent</p>

      <div className="flex-1 overflow-y-auto">
        {calls.map((call) => (
          <div
            key={call.id}
            className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-wa-bg-hover"
          >
            <Image
              src={call.avatar}
              alt={call.name}
              width={49}
              height={49}
              className="shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[16px] text-wa-text-primary">{call.name}</p>
              <div
                className={`flex items-center gap-1 text-[13px] ${
                  call.missed ? "text-red-400" : "text-wa-text-secondary"
                }`}
              >
                {call.direction === "outgoing" ? (
                  <ArrowUpRight size={14} />
                ) : (
                  <ArrowDownLeft size={14} />
                )}
                <span>{call.time}</span>
              </div>
            </div>
            <button className="shrink-0 rounded-full p-2 text-wa-green-primary transition-colors hover:bg-wa-bg-active">
              {call.type === "video" ? <Video size={20} /> : <Phone size={19} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
