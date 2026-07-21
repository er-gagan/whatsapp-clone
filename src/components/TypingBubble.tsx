export default function TypingBubble() {
  return (
    <div className="flex justify-start px-4 sm:px-10">
      <div className="relative mb-1.5 flex items-center gap-1 rounded-lg rounded-tl-none bg-wa-bg-bubble-in px-3.5 py-3 shadow-sm">
        <span className="typing-dot h-2 w-2 rounded-full bg-wa-text-secondary [animation-delay:0ms]" />
        <span className="typing-dot h-2 w-2 rounded-full bg-wa-text-secondary [animation-delay:150ms]" />
        <span className="typing-dot h-2 w-2 rounded-full bg-wa-text-secondary [animation-delay:300ms]" />
      </div>
    </div>
  );
}
