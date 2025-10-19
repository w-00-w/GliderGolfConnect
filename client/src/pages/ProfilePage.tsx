import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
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
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    bio: "",
    location: "",
    flightHours: 0,
    gliderType: "",
    certifications: [] as string[],
  });

  useEffect(() => {
    if (user) {
      setFormData({
        bio: user.bio || "",
        location: user.location || "",
        flightHours: user.flightHours || 0,
        gliderType: user.gliderType || "",
        certifications: user.certifications || [],
      });
    }
  }, [user]);

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest("PATCH", "/api/users/profile", data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      setIsEditing(false);
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <header className="sticky top-0 z-40 bg-card border-b border-card-border">
          <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold">Profile</h1>
            <ThemeToggle />
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-6">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading profile...</p>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <header className="sticky top-0 z-40 bg-card border-b border-card-border">
          <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold">Profile</h1>
            <ThemeToggle />
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-6">
          <div className="text-center py-12">
            <p className="text-destructive">Failed to load profile. Please try again.</p>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  const userName = `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Anonymous";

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
          name={userName}
          bio={user.bio || undefined}
          avatarUrl={user.profileImageUrl ?? undefined}
          location={user.location ?? undefined}
          certifications={user.certifications || []}
          flightHours={user.flightHours || 0}
          gliderType={user.gliderType || undefined}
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
                  setFormData({ ...formData, flightHours: parseInt(e.target.value) || 0 })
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
              <Button 
                type="submit" 
                className="flex-1" 
                data-testid="button-save-profile"
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
}
