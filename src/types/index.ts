export type MessageStatus = "sent" | "delivered" | "read";

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text?: string;
  imageUrl?: string;
  timestamp: string;
  status: MessageStatus;
  isOutgoing: boolean;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  isTyping: boolean;
  isPinned: boolean;
  isMuted: boolean;
  isGroup: boolean;
}

export interface StatusUpdate {
  id: string;
  name: string;
  avatar: string;
  time: string;
  viewed: boolean;
  hasUpdate: boolean;
}

export type CallType = "voice" | "video";
export type CallDirection = "incoming" | "outgoing";

export interface CallLog {
  id: string;
  name: string;
  avatar: string;
  type: CallType;
  direction: CallDirection;
  missed: boolean;
  time: string;
}
