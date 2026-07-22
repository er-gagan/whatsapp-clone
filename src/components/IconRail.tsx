"use client";

import { MessageCircle, CircleDashed, Phone, Radio, Users2, Settings, CircleUserRound } from "lucide-react";

export type MainTab = "chats" | "status" | "calls" | "channels" | "communities" | "settings";

interface IconRailProps {
  activeTab: MainTab;
  onChangeTab: (tab: MainTab) => void;
}

const topItems: { key: MainTab; icon: typeof MessageCircle; label: string }[] = [
  { key: "chats", icon: MessageCircle, label: "Chats" },
  { key: "status", icon: CircleDashed, label: "Status" },
  { key: "channels", icon: Radio, label: "Channels" },
  { key: "communities", icon: Users2, label: "Communities" },
  { key: "calls", icon: Phone, label: "Calls" }
];

export default function IconRail({ activeTab, onChangeTab }: IconRailProps) {
  return (
    <div className="hidden h-full w-14 shrink-0 flex-col items-center justify-between border-r border-wa-border bg-wa-bg-panel py-3 md:flex">
      <div className="flex flex-col items-center gap-1">
        {topItems.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            title={label}
            onClick={() => onChangeTab(key)}
            className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
              activeTab === key
                ? "bg-wa-bg-active text-wa-green-primary"
                : "text-wa-icon hover:bg-wa-bg-hover"
            }`}
          >
            <Icon size={22} strokeWidth={activeTab === key ? 2.2 : 1.8} />
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1">
        <button
          title="Settings"
          onClick={() => onChangeTab("settings")}
          className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
            activeTab === "settings"
              ? "bg-wa-bg-active text-wa-green-primary"
              : "text-wa-icon hover:bg-wa-bg-hover"
          }`}
        >
          <Settings size={22} strokeWidth={activeTab === "settings" ? 2.2 : 1.8} />
        </button>
        <button title="Profile" className="flex h-11 w-11 items-center justify-center rounded-lg text-wa-icon hover:bg-wa-bg-hover">
          <CircleUserRound size={24} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
