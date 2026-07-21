import { Check, CheckCheck } from "lucide-react";
import { MessageStatus } from "@/types";

interface MessageTicksProps {
  status: MessageStatus;
}

export default function MessageTicks({ status }: MessageTicksProps) {
  if (status === "sent") {
    return <Check size={16} className="text-wa-text-secondary" />;
  }

  return (<>
    <CheckCheck
      size={16}
      className={status === "read" ? "text-wa-blue-tick" : "text-wa-text-secondary"}
    />
  </>
  );
}
