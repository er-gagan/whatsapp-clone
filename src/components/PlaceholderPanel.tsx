import { LucideIcon } from "lucide-react";

interface PlaceholderPanelProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function PlaceholderPanel({ title, description, icon: Icon }: PlaceholderPanelProps) {
  return (
    <div className="flex h-full w-full flex-col bg-wa-bg-panel">
      <div className="px-4 py-2.5">
        <h1 className="text-[19px] font-medium text-wa-text-primary">{title}</h1>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-wa-bg-hover">
          <Icon size={30} className="text-wa-text-secondary" strokeWidth={1.4} />
        </div>
        <p className="text-sm text-wa-text-secondary">{description}</p>
      </div>
    </div>
  );
}
