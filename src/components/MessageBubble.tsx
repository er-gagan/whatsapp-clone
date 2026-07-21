import { Message } from "@/types";
import MessageTicks from "./MessageTicks";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`flex ${message.isOutgoing ? "justify-end" : "justify-start"} px-4 sm:px-10`}>
      <div
        className={`relative mb-1.5 max-w-[75%] rounded-lg px-2.5 py-1.5 shadow-sm sm:max-w-[65%] ${
          message.isOutgoing
            ? "rounded-tr-none bg-wa-bg-bubble-out bubble-tail-out"
            : "rounded-tl-none bg-wa-bg-bubble-in bubble-tail-in"
        }`}
      >
        <p className="whitespace-pre-wrap wrap-break-word pr-14 text-[14.5px] leading-4.75 text-wa-text-primary">
          {message.text}
        </p>
        <span className="absolute bottom-1 right-2.5 flex items-center gap-1 text-[11px] text-wa-text-secondary">
          {message.timestamp}
          {message.isOutgoing && <MessageTicks status={message.status} />}
        </span>
      </div>
    </div>
  );
}
