"use client";

import { useState } from "react";
import { Radio, Users2, Settings } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import EmptyState from "@/components/EmptyState";
import IconRail, { MainTab } from "@/components/IconRail";
import StatusPanel from "@/components/StatusPanel";
import CallsPanel from "@/components/CallsPanel";
import PlaceholderPanel from "@/components/PlaceholderPanel";
import { chats, messagesByChat, myStatus, statusUpdates, callLogs } from "@/data/mockData";

export default function Home() {
  const [activeTab, setActiveTab] = useState<MainTab>("chats");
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

  const handleChangeTab = (tab: MainTab) => {
    setActiveTab(tab);
    setShowChatOnMobile(false);
  };

  const renderLeftPanel = () => {
    switch (activeTab) {
      case "status":
        return <StatusPanel myStatus={myStatus} updates={statusUpdates} />;
      case "channels":
        return (
          <PlaceholderPanel
            title="Channels"
            description="Stay updated on topics that matter to you. Follow channels to get their updates."
            icon={Radio}
          />
        );
      case "communities":
        return (
          <PlaceholderPanel
            title="Communities"
            description="Communities bring members together in topic-based groups, and make it easy to get admin announcements."
            icon={Users2}
          />
        );
      case "settings":
        return (
          <PlaceholderPanel
            title="Settings"
            description="Manage your account, privacy, notifications and chat preferences."
            icon={Settings}
          />
        );
      default:
        return <Sidebar chats={chats} activeChatId={activeChatId} onSelectChat={handleSelectChat} />;
    }
  };

  const renderRightPanel = () => {
    if (activeTab === "chats") {
      return activeChat ? (
        <ChatWindow
          chat={activeChat}
          initialMessages={messagesByChat[activeChat.id] ?? []}
          onBack={handleBack}
        />
      ) : (
        <EmptyState />
      );
    }

    return <EmptyState />;
  };

  return (
    <main className="flex h-dvh w-full items-center justify-center bg-wa-bg-app p-0 md:p-4">
      <div className="flex h-full w-full max-w-[1600px] overflow-hidden bg-wa-bg-panel md:h-[95vh] md:rounded-lg md:shadow-2xl">
        <IconRail activeTab={activeTab} onChangeTab={handleChangeTab} />

        <div
          className={`h-full w-full shrink-0 border-r border-wa-border md:w-100 lg:w-105 ${showChatOnMobile ? "hidden md:block" : "block"
            }`}
        >
          {activeTab === "calls" ? <CallsPanel calls={callLogs} /> : renderLeftPanel()}
        </div>

        <div className={`h-full w-full flex-1 ${showChatOnMobile ? "block" : "hidden md:block"}`}>
          {renderRightPanel()}
        </div>
      </div>
    </main>
  );
}
