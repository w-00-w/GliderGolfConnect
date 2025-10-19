import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import ConversationCard from "@/components/ConversationCard";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";

// TODO: remove mock data
const mockConversations = [
  {
    id: "1",
    name: "Mike Johnson",
    lastMessage: "See you at the field tomorrow!",
    timestamp: new Date(Date.now() - 3600000),
    unreadCount: 2,
  },
  {
    id: "2",
    name: "Emma Davis",
    lastMessage: "Thanks for the tips on thermals yesterday",
    timestamp: new Date(Date.now() - 86400000),
    unreadCount: 0,
  },
  {
    id: "3",
    name: "Alex Thompson",
    lastMessage: "Did you see the forecast for this weekend?",
    timestamp: new Date(Date.now() - 172800000),
    unreadCount: 0,
  },
];

export default function MessagesPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = mockConversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">Messages</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-messages"
          />
        </div>

        <div className="space-y-2">
          {filteredConversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              {...conversation}
              onClick={() => setLocation(`/chat/${conversation.id}`)}
            />
          ))}
          {filteredConversations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No conversations found</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
