import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Plane } from "lucide-react";
import { format } from "date-fns";

interface FlightLogCardProps {
  id: string;
  date: Date;
  duration: number;
  location: string;
  gliderType: string;
  notes?: string;
  onClick?: () => void;
}

export default function FlightLogCard({
  date,
  duration,
  location,
  gliderType,
  notes,
  onClick,
}: FlightLogCardProps) {
  return (
    <Card
      className={`p-4 space-y-3 ${onClick ? "cursor-pointer hover-elevate active-elevate-2" : ""}`}
      onClick={onClick}
      data-testid="card-flight-log"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium" data-testid="text-flight-date">
            {format(date, "MMM d, yyyy")}
          </span>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Plane className="h-3 w-3" />
          {gliderType}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span data-testid="text-flight-duration">{duration} min</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="truncate" data-testid="text-flight-location">
            {location}
          </span>
        </div>
      </div>

      {notes && (
        <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-flight-notes">
          {notes}
        </p>
      )}
    </Card>
  );
}
