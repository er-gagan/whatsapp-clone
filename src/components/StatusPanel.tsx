import Image from "next/image";
import { MoreVertical, Search, Plus, Camera, Pencil } from "lucide-react";
import { StatusUpdate } from "@/types";

interface StatusPanelProps {
  myStatus: StatusUpdate;
  updates: StatusUpdate[];
}

function StatusRing({ src, name, viewed }: { src: string; name: string; viewed: boolean }) {
  return (
    <div
      className={`rounded-full p-0.5 ${viewed ? "bg-wa-text-secondary/40" : "bg-wa-green-primary"
        }`}
    >
      <div className="rounded-full bg-wa-bg-panel p-0.5">
        <Image
          src={src}
          alt={name}
          width={49}
          height={49}
          className="rounded-full object-cover"
        />
      </div>
    </div>
  );
}

export default function StatusPanel({ myStatus, updates }: StatusPanelProps) {
  const recent = updates.filter((update) => !update.viewed);
  const viewed = updates.filter((update) => update.viewed);

  return (
    <div className="flex h-full w-full flex-col bg-wa-bg-panel">
      <div className="flex items-center justify-between px-4 py-2.5">
        <h1 className="text-[19px] font-medium text-wa-text-primary">Status</h1>
        <div className="flex items-center gap-1">
          <button className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover">
            <Search size={20} />
          </button>
          <button className="rounded-full p-2 text-wa-icon transition-colors hover:bg-wa-bg-hover">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <button className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-wa-bg-hover">
          <div className="relative shrink-0">
            <Image
              src={myStatus.avatar}
              alt="My status"
              width={53}
              height={53}
              className="rounded-full object-cover"
            />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-wa-bg-panel bg-wa-green-primary text-wa-bg-panel">
              <Plus size={12} strokeWidth={3} />
            </span>
          </div>
          <div>
            <p className="text-[16px] text-wa-text-primary">My status</p>
            <p className="text-[13px] text-wa-text-secondary">Tap to add status update</p>
          </div>
        </button>

        {recent.length > 0 && (
          <p className="px-4 pb-1 pt-3 text-[13px] font-medium text-wa-green-primary">Recent</p>
        )}
        {recent.map((update) => (
          <button
            key={update.id}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-wa-bg-hover"
          >
            <StatusRing src={update.avatar} name={update.name} viewed={update.viewed} />
            <div>
              <p className="text-[16px] text-wa-text-primary">{update.name}</p>
              <p className="text-[13px] text-wa-text-secondary">{update.time}</p>
            </div>
          </button>
        ))}

        {viewed.length > 0 && (
          <p className="px-4 pb-1 pt-3 text-[13px] font-medium text-wa-text-secondary">Viewed</p>
        )}
        {viewed.map((update) => (
          <button
            key={update.id}
            className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-wa-bg-hover"
          >
            <StatusRing src={update.avatar} name={update.name} viewed={update.viewed} />
            <div>
              <p className="text-[16px] text-wa-text-primary">{update.name}</p>
              <p className="text-[13px] text-wa-text-secondary">{update.time}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-col items-end gap-3 px-4 pb-5">
        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-wa-bg-hover text-wa-icon shadow-md transition-colors hover:bg-wa-bg-active">
          <Pencil size={18} />
        </button>
        <button className="flex h-13 w-13 items-center justify-center rounded-full bg-wa-green-primary p-4 text-wa-bg-app shadow-md transition-colors hover:opacity-90">
          <Camera size={20} />
        </button>
      </div>
    </div>
  );
}
