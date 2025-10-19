import {
  users,
  flightLogs,
  messages,
  type User,
  type UpsertUser,
  type FlightLog,
  type InsertFlightLog,
  type Message,
  type InsertMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, or, and, desc, asc, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  updateUserProfile(
    id: string,
    profile: Partial<Pick<User, "bio" | "location" | "flightHours" | "gliderType" | "certifications">>
  ): Promise<User | undefined>;

  // Flight log operations
  createFlightLog(log: InsertFlightLog): Promise<FlightLog>;
  getFlightLogsByUser(userId: string): Promise<FlightLog[]>;
  deleteFlightLog(id: string, userId: string): Promise<boolean>;

  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getConversation(userId1: string, userId2: string): Promise<Message[]>;
  getConversations(userId: string): Promise<Array<{
    otherUser: User;
    lastMessage: Message;
    unreadCount: number;
  }>>;
  markMessagesAsRead(userId: string, senderId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(asc(users.firstName));
  }

  async updateUserProfile(
    id: string,
    profile: Partial<Pick<User, "bio" | "location" | "flightHours" | "gliderType" | "certifications">>
  ): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...profile, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Flight log operations
  async createFlightLog(log: InsertFlightLog): Promise<FlightLog> {
    const [flightLog] = await db.insert(flightLogs).values(log).returning();
    return flightLog;
  }

  async getFlightLogsByUser(userId: string): Promise<FlightLog[]> {
    return await db
      .select()
      .from(flightLogs)
      .where(eq(flightLogs.userId, userId))
      .orderBy(desc(flightLogs.date));
  }

  async deleteFlightLog(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(flightLogs)
      .where(and(eq(flightLogs.id, id), eq(flightLogs.userId, userId)))
      .returning();
    return result.length > 0;
  }

  // Message operations
  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async getConversation(userId1: string, userId2: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(
        or(
          and(eq(messages.senderId, userId1), eq(messages.receiverId, userId2)),
          and(eq(messages.senderId, userId2), eq(messages.receiverId, userId1))
        )
      )
      .orderBy(asc(messages.createdAt));
  }

  async getConversations(userId: string): Promise<Array<{
    otherUser: User;
    lastMessage: Message;
    unreadCount: number;
  }>> {
    // Get all users the current user has messaged with
    const conversations = await db
      .select({
        message: messages,
        otherUser: users,
      })
      .from(messages)
      .innerJoin(
        users,
        or(
          and(
            eq(messages.senderId, userId),
            eq(messages.receiverId, users.id)
          ),
          and(
            eq(messages.receiverId, userId),
            eq(messages.senderId, users.id)
          )
        )
      )
      .where(or(eq(messages.senderId, userId), eq(messages.receiverId, userId)))
      .orderBy(desc(messages.createdAt));

    // Group by other user and get last message + unread count
    const conversationMap = new Map<string, {
      otherUser: User;
      lastMessage: Message;
      unreadCount: number;
    }>();

    for (const { message, otherUser } of conversations) {
      if (!conversationMap.has(otherUser.id)) {
        // Count unread messages from this user
        const unreadCount = conversations.filter(
          (c) =>
            c.message.senderId === otherUser.id &&
            c.message.receiverId === userId &&
            !c.message.readAt
        ).length;

        conversationMap.set(otherUser.id, {
          otherUser,
          lastMessage: message,
          unreadCount,
        });
      }
    }

    return Array.from(conversationMap.values());
  }

  async markMessagesAsRead(userId: string, senderId: string): Promise<void> {
    await db
      .update(messages)
      .set({ readAt: new Date() })
      .where(
        and(
          eq(messages.receiverId, userId),
          eq(messages.senderId, senderId),
          sql`${messages.readAt} IS NULL`
        )
      );
  }
}

export const storage = new DatabaseStorage();
