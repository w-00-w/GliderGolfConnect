import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import MessageBubble from "@/components/MessageBubble";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// TODO: remove mock data
const mockMessages = [
  {
    id: "1",
    content: "Hey! Did you see the weather forecast for tomorrow? Looks like great soaring conditions!",
    timestamp: new Date(Date.now() - 7200000),
    isSent: false,
  },
  {
    id: "2",
    content: "Yes! I'm planning to fly early morning. Want to join?",
    timestamp: new Date(Date.now() - 5400000),
    isSent: true,
  },
  {
    id: "3",
    content: "Absolutely! I'll be at the field by 8 AM. See you there!",
    timestamp: new Date(Date.now() - 3600000),
    isSent: false,
  },
];

export default function ChatPage() {
  const [, params] = useRoute("/chat/:id");
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const otherUserName = "Mike Johnson"; // TODO: Get from params.id

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      content: newMessage,
      timestamp: new Date(),
      isSent: true,
    };

    setMessages([...messages, message]);
    setNewMessage("");
    console.log("Message sent:", message.content);
  };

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
            <AvatarFallback>MJ</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="font-semibold" data-testid="text-chat-name">
              {otherUserName}
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-4 max-w-2xl mx-auto w-full">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            content={message.content}
            timestamp={message.timestamp}
            isSent={message.isSent}
            senderName={message.isSent ? undefined : otherUserName}
          />
        ))}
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
          <Button type="submit" size="icon" data-testid="button-send">
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
