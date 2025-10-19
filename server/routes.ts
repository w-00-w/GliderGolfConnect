import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, getSession } from "./replitAuth";
import { insertFlightLogSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";

// WebSocket connection management
const connections = new Map<string, WebSocket>();

// Profile update schema
const updateProfileSchema = z.object({
  bio: z.string().max(500).optional(),
  location: z.string().max(200).optional(),
  flightHours: z.number().min(0).max(100000).optional(),
  gliderType: z.string().max(100).optional(),
  certifications: z.array(z.string().max(50)).max(20).optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User routes
  app.get("/api/users", isAuthenticated, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get("/api/users/:id", isAuthenticated, async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.patch("/api/users/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate request body
      const validatedData = updateProfileSchema.parse(req.body);
      
      const user = await storage.updateUserProfile(userId, validatedData);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json(user);
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid profile data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Flight log routes
  app.get("/api/flight-logs", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const logs = await storage.getFlightLogsByUser(userId);
      res.json(logs);
    } catch (error) {
      console.error("Error fetching flight logs:", error);
      res.status(500).json({ message: "Failed to fetch flight logs" });
    }
  });

  app.post("/api/flight-logs", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertFlightLogSchema.parse({
        ...req.body,
        userId,
      });

      const log = await storage.createFlightLog(validatedData);
      res.json(log);
    } catch (error) {
      console.error("Error creating flight log:", error);
      res.status(400).json({ message: "Invalid flight log data" });
    }
  });

  app.delete("/api/flight-logs/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const deleted = await storage.deleteFlightLog(req.params.id, userId);
      
      if (!deleted) {
        return res.status(404).json({ message: "Flight log not found" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting flight log:", error);
      res.status(500).json({ message: "Failed to delete flight log" });
    }
  });

  // Message routes
  app.get("/api/conversations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.get("/api/messages/:otherUserId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { otherUserId } = req.params;
      
      const messages = await storage.getConversation(userId, otherUserId);
      
      // Mark messages as read
      await storage.markMessagesAsRead(userId, otherUserId);
      
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", isAuthenticated, async (req: any, res) => {
    try {
      const senderId = req.user.claims.sub;
      const validatedData = insertMessageSchema.parse({
        ...req.body,
        senderId,
      });

      const message = await storage.createMessage(validatedData);

      // Send via WebSocket if receiver is connected
      const receiverWs = connections.get(validatedData.receiverId);
      if (receiverWs && receiverWs.readyState === WebSocket.OPEN) {
        receiverWs.send(
          JSON.stringify({
            type: "new_message",
            message,
          })
        );
      }

      res.json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(400).json({ message: "Invalid message data" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time messaging
  const wss = new WebSocketServer({ 
    server: httpServer, 
    path: "/ws",
    verifyClient: (info, cb) => {
      // Parse session from upgrade request
      const sessionMiddleware = getSession();
      sessionMiddleware(info.req as any, {} as any, () => {
        const req = info.req as any;
        const isAuth = req.isAuthenticated && req.isAuthenticated();
        cb(isAuth, isAuth ? 200 : 401);
      });
    }
  });

  wss.on("connection", (ws: WebSocket, req: any) => {
    // Get userId from authenticated session
    const userId = req.user?.claims?.sub;
    
    if (!userId) {
      ws.close(1008, "Unauthorized");
      return;
    }

    connections.set(userId, ws);
    console.log(`WebSocket connected for user: ${userId}`);

    ws.on("close", () => {
      connections.delete(userId);
      console.log(`WebSocket disconnected for user: ${userId}`);
    });

    ws.on("error", (error) => {
      console.error(`WebSocket error for user ${userId}:`, error);
      connections.delete(userId);
    });
  });

  return httpServer;
}
