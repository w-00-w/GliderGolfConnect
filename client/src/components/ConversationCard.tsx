import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";

interface ConversationCardProps {
  id: string;
  name: string;
  avatarUrl?: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount?: number;
  onClick: () => void;
}

export default function ConversationCard({
  name,
  avatarUrl,
  lastMessage,
  timestamp,
  unreadCount = 0,
  onClick,
}: ConversationCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-4 hover-elevate active-elevate-2 bg-card rounded-lg transition-all"
      data-testid="button-conversation"
    >
      <Avatar className="w-12 h-12 flex-shrink-0">
        <AvatarImage src={avatarUrl} alt={name} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <h3
            className={`font-medium truncate ${
              unreadCount > 0 ? "font-semibold" : ""
            }`}
            data-testid="text-conversation-name"
          >
            {name}
          </h3>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {formatDistanceToNow(timestamp, { addSuffix: true })}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p
            className={`text-sm truncate ${
              unreadCount > 0
                ? "text-foreground font-medium"
                : "text-muted-foreground"
            }`}
            data-testid="text-last-message"
          >
            {lastMessage}
          </p>
          {unreadCount > 0 && (
            <span className="flex-shrink-0 bg-primary text-primary-foreground text-xs font-semibold rounded-full h-5 min-w-5 px-1.5 flex items-center justify-center" data-testid="badge-unread">
              {unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
