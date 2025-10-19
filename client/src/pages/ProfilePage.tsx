import { useState } from "react";
import ProfileHeader from "@/components/ProfileHeader";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

// TODO: remove mock data
export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Sarah Mitchell",
    bio: "Passionate about soaring and cross-country flights",
    location: "Boulder, Colorado",
    certifications: ["PPL-G", "Cross-Country", "Aerobatics"],
    flightHours: 450,
    gliderType: "ASW 28",
  });

  const [formData, setFormData] = useState(profileData);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileData(formData);
    setIsEditing(false);
    console.log("Profile updated:", formData);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">Profile</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <ProfileHeader
          {...profileData}
          isOwnProfile={true}
          onEdit={() => setIsEditing(true)}
        />
      </main>

      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="input-profile-name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                data-testid="input-profile-bio"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                data-testid="input-profile-location"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="flightHours">Flight Hours</Label>
              <Input
                id="flightHours"
                type="number"
                value={formData.flightHours}
                onChange={(e) =>
                  setFormData({ ...formData, flightHours: parseInt(e.target.value) })
                }
                data-testid="input-flight-hours"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gliderType">Glider Type</Label>
              <Input
                id="gliderType"
                value={formData.gliderType}
                onChange={(e) => setFormData({ ...formData, gliderType: e.target.value })}
                data-testid="input-glider-type"
              />
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditing(false)}
                className="flex-1"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" data-testid="button-save-profile">
                Save Changes
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
}
