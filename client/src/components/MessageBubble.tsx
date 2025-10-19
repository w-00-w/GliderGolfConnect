import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

interface MessageBubbleProps {
  content: string;
  timestamp: Date;
  isSent: boolean;
  senderName?: string;
  senderAvatar?: string;
}

export default function MessageBubble({
  content,
  timestamp,
  isSent,
  senderName,
  senderAvatar,
}: MessageBubbleProps) {
  return (
    <div
      className={`flex gap-2 ${isSent ? "flex-row-reverse" : "flex-row"}`}
      data-testid={`message-${isSent ? "sent" : "received"}`}
    >
      {!isSent && (
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src={senderAvatar} />
          <AvatarFallback className="text-xs">
            {senderName?.charAt(0) || "?"}
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={`max-w-[75%] rounded-lg px-4 py-2 ${
          isSent
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground"
        }`}
      >
        <p className="text-sm whitespace-pre-wrap break-words" data-testid="text-message-content">
          {content}
        </p>
        <p
          className={`text-xs mt-1 ${
            isSent ? "text-primary-foreground/70" : "text-muted-foreground"
          }`}
          data-testid="text-message-time"
        >
          {format(timestamp, "HH:mm")}
        </p>
      </div>
    </div>
  );
}
