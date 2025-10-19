import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, MapPin } from "lucide-react";

interface UserCardProps {
  id: string;
  name: string;
  avatarUrl?: string;
  location?: string;
  flightHours: number;
  certifications?: string[];
  onMessage: () => void;
  onViewProfile: () => void;
}

export default function UserCard({
  name,
  avatarUrl,
  location,
  flightHours,
  certifications = [],
  onMessage,
  onViewProfile,
}: UserCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="bg-card rounded-lg p-4 space-y-3 hover-elevate">
      <div className="flex items-start gap-3">
        <button onClick={onViewProfile} className="flex-shrink-0">
          <Avatar className="w-12 h-12">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </button>
        <div className="flex-1 min-w-0">
          <button
            onClick={onViewProfile}
            className="text-left w-full group"
            data-testid="button-view-profile"
          >
            <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
              {name}
            </h3>
          </button>
          {location && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{location}</span>
            </div>
          )}
          <div className="text-sm text-muted-foreground mt-1">
            {flightHours} flight hours
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={onMessage}
          data-testid="button-message-user"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      </div>
      {certifications.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {certifications.slice(0, 3).map((cert) => (
            <Badge key={cert} variant="secondary" className="text-xs">
              {cert}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
