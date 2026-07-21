import { Lock, MessageCircle } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="hidden h-full flex-1 flex-col items-center justify-center gap-6 border-b-4 border-wa-green-primary bg-wa-bg-panel-header px-10 text-center md:flex">
      <div className="flex h-28 w-28 items-center justify-center rounded-full bg-wa-bg-hover">
        <MessageCircle size={56} className="text-wa-text-secondary" strokeWidth={1} />
      </div>
      <div>
        <h1 className="text-[32px] font-light text-wa-text-primary">WhatsApp Clone</h1>
        <p className="mt-3 max-w-sm text-sm text-wa-text-secondary">
          Send and receive messages without keeping your phone online. Select a chat from the
          list to start messaging.
        </p>
      </div>
      <p className="mt-6 flex items-center gap-1.5 text-xs text-wa-text-secondary">
        <Lock size={12} />
        Your personal messages are end-to-end encrypted
      </p>
    </div>
  );
}
