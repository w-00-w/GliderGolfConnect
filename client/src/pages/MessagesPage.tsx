import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import ConversationCard from "@/components/ConversationCard";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import type { User, Message } from "@shared/schema";

interface Conversation {
  otherUser: User;
  lastMessage: Message;
  unreadCount: number;
}

export default function MessagesPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: conversations = [], isLoading, error } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const filteredConversations = conversations.filter((conv) => {
    const fullName = `${conv.otherUser.firstName || ""} ${conv.otherUser.lastName || ""}`.trim();
    return fullName.toLowerCase().includes(searchQuery.toLowerCase());
  });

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
          {isLoading && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading conversations...</p>
            </div>
          )}
          {error && (
            <div className="text-center py-12">
              <p className="text-destructive">Failed to load conversations. Please try again.</p>
            </div>
          )}
          {!isLoading && !error && filteredConversations.map((conv) => (
            <ConversationCard
              key={conv.otherUser.id}
              id={conv.otherUser.id}
              name={`${conv.otherUser.firstName || ""} ${conv.otherUser.lastName || ""}`.trim() || "Anonymous"}
              avatarUrl={conv.otherUser.profileImageUrl ?? undefined}
              lastMessage={conv.lastMessage.content}
              timestamp={new Date(conv.lastMessage.createdAt!)}
              unreadCount={conv.unreadCount}
              onClick={() => setLocation(`/chat/${conv.otherUser.id}`)}
            />
          ))}
          {!isLoading && !error && filteredConversations.length === 0 && (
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
