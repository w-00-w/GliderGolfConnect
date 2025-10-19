import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Users } from "lucide-react";
import UserCard from "@/components/UserCard";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";

// TODO: remove mock data
const mockUsers = [
  {
    id: "1",
    name: "Alex Thompson",
    location: "Denver, CO",
    flightHours: 320,
    certifications: ["PPL-G", "Cross-Country"],
  },
  {
    id: "2",
    name: "Lisa Chen",
    location: "Salt Lake City, UT",
    flightHours: 580,
    certifications: ["PPL-G", "Instructor", "Aerobatics"],
  },
  {
    id: "3",
    name: "Michael Porter",
    location: "Boulder, CO",
    flightHours: 210,
    certifications: ["PPL-G"],
  },
];

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = mockUsers.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              {...user}
              onMessage={() => {
                console.log("Message user:", user.id);
                setLocation(`/chat/${user.id}`);
              }}
              onViewProfile={() => {
                console.log("View profile:", user.id);
                setLocation(`/user/${user.id}`);
              }}
            />
          ))}
          {filteredUsers.length === 0 && (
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
