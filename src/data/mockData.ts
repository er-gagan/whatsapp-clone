import { Chat, Message, StatusUpdate, CallLog } from "@/types";

export const chats: Chat[] = [
  {
    id: "1",
    name: "Aarav Sharma",
    avatar: "https://i.pravatar.cc/150?img=12",
    lastMessage: "Bhai kal milte hai office me",
    lastMessageTime: "10:42 AM",
    unreadCount: 2,
    isOnline: true,
    isTyping: false,
    isPinned: true,
    isMuted: false,
    isGroup: false
  },
  {
    id: "2",
    name: "Family Group 👨‍👩‍👧‍👦",
    avatar: "https://i.pravatar.cc/150?img=5",
    lastMessage: "Papa: Dinner is ready, come down",
    lastMessageTime: "10:15 AM",
    unreadCount: 5,
    isOnline: false,
    isTyping: false,
    isPinned: true,
    isMuted: false,
    isGroup: true
  },
  {
    id: "3",
    name: "Priya Verma",
    avatar: "https://i.pravatar.cc/150?img=25",
    lastMessage: "typing...",
    lastMessageTime: "9:58 AM",
    unreadCount: 0,
    isOnline: true,
    isTyping: true,
    isPinned: false,
    isMuted: false,
    isGroup: false
  },
  {
    id: "4",
    name: "Rohit Kumar",
    avatar: "https://i.pravatar.cc/150?img=33",
    lastMessage: "✓✓ Perfect, thanks!",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isPinned: false,
    isMuted: true,
    isGroup: false
  },
  {
    id: "5",
    name: "College Batch 2024",
    avatar: "https://i.pravatar.cc/150?img=45",
    lastMessage: "Sanya: Anyone free for a call?",
    lastMessageTime: "Yesterday",
    unreadCount: 12,
    isOnline: false,
    isTyping: false,
    isPinned: false,
    isMuted: false,
    isGroup: true
  },
  {
    id: "6",
    name: "Neha Gupta",
    avatar: "https://i.pravatar.cc/150?img=47",
    lastMessage: "Ok great, see you then!",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isPinned: false,
    isMuted: false,
    isGroup: false
  },
  {
    id: "7",
    name: "Vikram Singh",
    avatar: "https://i.pravatar.cc/150?img=51",
    lastMessage: "Sent an attachment",
    lastMessageTime: "Monday",
    unreadCount: 0,
    isOnline: false,
    isTyping: false,
    isPinned: false,
    isMuted: false,
    isGroup: false
  },
  {
    id: "8",
    name: "Ananya Iyer",
    avatar: "https://i.pravatar.cc/150?img=32",
    lastMessage: "Haha that's hilarious 😂",
    lastMessageTime: "Sunday",
    unreadCount: 0,
    isOnline: true,
    isTyping: false,
    isPinned: false,
    isMuted: false,
    isGroup: false
  }
];

export const messagesByChat: Record<string, Message[]> = {
  "1": [
    {
      id: "m1",
      chatId: "1",
      senderId: "1",
      text: "Bhai kal ka plan confirm hai na?",
      timestamp: "10:30 AM",
      status: "read",
      isOutgoing: false
    },
    {
      id: "m2",
      chatId: "1",
      senderId: "me",
      text: "Haan bilkul, office ke baad milte hai",
      timestamp: "10:32 AM",
      status: "read",
      isOutgoing: true
    },
    {
      id: "m3",
      chatId: "1",
      senderId: "1",
      text: "Perfect, main 6 baje free ho jaunga",
      timestamp: "10:35 AM",
      status: "read",
      isOutgoing: false
    },
    {
      id: "m4",
      chatId: "1",
      senderId: "me",
      text: "Sounds good, location bhej dena",
      timestamp: "10:36 AM",
      status: "read",
      isOutgoing: true
    },
    {
      id: "m5",
      chatId: "1",
      senderId: "1",
      text: "Bhai kal milte hai office me",
      timestamp: "10:42 AM",
      status: "delivered",
      isOutgoing: false
    }
  ],
  "3": [
    {
      id: "m6",
      chatId: "3",
      senderId: "3",
      text: "Hey! Kaisi ho?",
      timestamp: "9:50 AM",
      status: "read",
      isOutgoing: false
    },
    {
      id: "m7",
      chatId: "3",
      senderId: "me",
      text: "Main badhiya, tum batao",
      timestamp: "9:52 AM",
      status: "read",
      isOutgoing: true
    }
  ]
};

export const myStatus: StatusUpdate = {
  id: "my-status",
  name: "My status",
  avatar: "https://i.pravatar.cc/150?img=68",
  time: "",
  viewed: false,
  hasUpdate: false
};

export const statusUpdates: StatusUpdate[] = [
  {
    id: "s1",
    name: "Aarav Sharma",
    avatar: "https://i.pravatar.cc/150?img=12",
    time: "12 minutes ago",
    viewed: false,
    hasUpdate: true
  },
  {
    id: "s2",
    name: "Priya Verma",
    avatar: "https://i.pravatar.cc/150?img=25",
    time: "45 minutes ago",
    viewed: false,
    hasUpdate: true
  },
  {
    id: "s3",
    name: "Rohit Kumar",
    avatar: "https://i.pravatar.cc/150?img=33",
    time: "3 hours ago",
    viewed: true,
    hasUpdate: true
  },
  {
    id: "s4",
    name: "Neha Gupta",
    avatar: "https://i.pravatar.cc/150?img=47",
    time: "Today, 8:10 AM",
    viewed: true,
    hasUpdate: true
  }
];

export const callLogs: CallLog[] = [
  {
    id: "c1",
    name: "Aarav Sharma",
    avatar: "https://i.pravatar.cc/150?img=12",
    type: "voice",
    direction: "outgoing",
    missed: false,
    time: "Today, 11:20 AM"
  },
  {
    id: "c2",
    name: "Priya Verma",
    avatar: "https://i.pravatar.cc/150?img=25",
    type: "video",
    direction: "incoming",
    missed: false,
    time: "Today, 9:05 AM"
  },
  {
    id: "c3",
    name: "Rohit Kumar",
    avatar: "https://i.pravatar.cc/150?img=33",
    type: "voice",
    direction: "incoming",
    missed: true,
    time: "Yesterday, 7:48 PM"
  },
  {
    id: "c4",
    name: "College Batch 2024",
    avatar: "https://i.pravatar.cc/150?img=45",
    type: "voice",
    direction: "outgoing",
    missed: false,
    time: "Yesterday, 4:12 PM"
  },
  {
    id: "c5",
    name: "Vikram Singh",
    avatar: "https://i.pravatar.cc/150?img=51",
    type: "video",
    direction: "outgoing",
    missed: true,
    time: "Monday, 2:30 PM"
  }
];
