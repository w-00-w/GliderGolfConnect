import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, MapPin, Award, Plane } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  bio?: string;
  avatarUrl?: string;
  location?: string;
  certifications: string[];
  flightHours: number;
  gliderType?: string;
  isOwnProfile?: boolean;
  onEdit?: () => void;
}

export default function ProfileHeader({
  name,
  bio,
  avatarUrl,
  location,
  certifications,
  flightHours,
  gliderType,
  isOwnProfile = false,
  onEdit,
}: ProfileHeaderProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="bg-card rounded-xl p-6 space-y-4">
      <div className="flex items-start gap-4">
        <Avatar className="w-24 h-24">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-semibold truncate" data-testid="text-profile-name">
                {name}
              </h2>
              {bio && (
                <p className="text-sm text-muted-foreground mt-1" data-testid="text-profile-bio">
                  {bio}
                </p>
              )}
            </div>
            {isOwnProfile && (
              <Button
                variant="outline"
                size="icon"
                onClick={onEdit}
                data-testid="button-edit-profile"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
          </div>
          {location && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
              <MapPin className="h-4 w-4" />
              <span data-testid="text-location">{location}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {certifications.map((cert) => (
          <Badge key={cert} variant="secondary" className="gap-1">
            <Award className="h-3 w-3" />
            {cert}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 pt-2">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-3xl font-bold text-primary" data-testid="text-flight-hours">
            {flightHours}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Flight Hours</div>
        </div>
        {gliderType && (
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Plane className="h-5 w-5 text-primary" />
            </div>
            <div className="text-sm font-medium" data-testid="text-glider-type">
              {gliderType}
            </div>
            <div className="text-xs text-muted-foreground mt-1">Glider Type</div>
          </div>
        )}
      </div>
    </div>
  );
}
