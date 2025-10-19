import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import MessageBubble from "@/components/MessageBubble";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useWebSocket } from "@/lib/websocket";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User, Message } from "@shared/schema";

export default function ChatPage() {
  const [, params] = useRoute("/chat/:id");
  const [, setLocation] = useLocation();
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user: currentUser } = useAuth();

  const otherUserId = params?.id || "";

  const { data: otherUser, isLoading: isLoadingUser } = useQuery<User>({
    queryKey: ["/api/users", otherUserId],
    enabled: !!otherUserId,
  });

  const { data: messages = [], isLoading: isLoadingMessages } = useQuery<Message[]>({
    queryKey: ["/api/messages", otherUserId],
    enabled: !!otherUserId,
  });

  const { lastMessage } = useWebSocket(currentUser?.id);

  useEffect(() => {
    if (lastMessage?.type === "new_message" && lastMessage.message.senderId === otherUserId) {
      queryClient.invalidateQueries({ queryKey: ["/api/messages", otherUserId] });
    }
  }, [lastMessage, otherUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      const res = await apiRequest("POST", "/api/messages", {
        receiverId: otherUserId,
        content,
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages", otherUserId] });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    },
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || sendMutation.isPending) return;

    sendMutation.mutate(newMessage);
    setNewMessage("");
  };

  const otherUserName = otherUser 
    ? `${otherUser.firstName || ""} ${otherUser.lastName || ""}`.trim() || "Anonymous"
    : "Loading...";

  const initials = otherUserName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center gap-3 p-4 max-w-2xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/messages")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Avatar className="w-10 h-10">
            <AvatarImage src={otherUser?.profileImageUrl ?? undefined} alt={otherUserName} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="font-semibold" data-testid="text-chat-name">
              {otherUserName}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 max-w-2xl mx-auto w-full">
        {isLoadingMessages && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading messages...</p>
          </div>
        )}
        {!isLoadingMessages && messages.map((message) => {
          const isSent = message.senderId === currentUser?.id;
          return (
            <MessageBubble
              key={message.id}
              content={message.content}
              timestamp={new Date(message.createdAt!)}
              isSent={isSent}
              senderName={isSent ? undefined : otherUserName}
            />
          );
        })}
        <div ref={messagesEndRef} />
      </main>

      <footer className="sticky bottom-0 bg-card border-t border-card-border p-4">
        <form
          onSubmit={handleSend}
          className="flex gap-2 max-w-2xl mx-auto"
          data-testid="form-send-message"
        >
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            data-testid="input-message"
            className="flex-1"
          />
          <Button 
            type="submit" 
            size="icon" 
            data-testid="button-send"
            disabled={sendMutation.isPending}
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
