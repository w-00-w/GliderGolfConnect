import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Users } from "lucide-react";
import UserCard from "@/components/UserCard";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import type { User } from "@shared/schema";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: users = [], isLoading, error } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    return fullName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">SkyConnect</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              Pilots Near You
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/directory")}
              data-testid="button-view-all"
            >
              View All
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search pilots..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="space-y-3">
          {isLoading && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading pilots...</p>
            </div>
          )}
          {error && (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load pilots. Please try again.</p>
            </div>
          )}
          {!isLoading && !error && filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              id={user.id}
              name={`${user.firstName || ""} ${user.lastName || ""}`.trim() || "Anonymous"}
              avatarUrl={user.profileImageUrl ?? undefined}
              location={user.location ?? undefined}
              flightHours={user.flightHours || 0}
              certifications={user.certifications || []}
              onMessage={() => {
                setLocation(`/chat/${user.id}`);
              }}
              onViewProfile={() => {
                setLocation(`/user/${user.id}`);
              }}
            />
          ))}
          {!isLoading && !error && filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No pilots found</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
