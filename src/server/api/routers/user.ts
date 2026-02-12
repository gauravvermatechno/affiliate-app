/**
 * User Router
 * Handles user-related tRPC procedures
 */

import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";

// Example user schema
const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  avatar: z.string().url().optional(),
  role: z.enum(["admin", "user", "guest"]),
  createdAt: z.date(),
});

type User = z.infer<typeof userSchema>;

// Mock user data (replace with database)
const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://github.com/shadcn.png",
    role: "admin",
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "user",
    createdAt: new Date(),
  },
];

export const userRouter = createTRPCRouter({
  /**
   * Get all users
   */
  getAll: publicProcedure.query(() => {
    return users;
  }),

  /**
   * Get user by ID
   */
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => {
      const user = users.find((u) => u.id === input.id);
      if (!user) {
        throw new Error("User not found");
      }
      return user;
    }),

  /**
   * Get current user profile (protected)
   */
  getProfile: protectedProcedure.query(({ ctx }) => {
    // In real app, get user from ctx.user
    return users[0];
  }),

  /**
   * Update user profile
   */
  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).optional(),
        avatar: z.string().url().optional(),
      })
    )
    .mutation(({ input, ctx }) => {
      // In real app, update user in database
      const user = users[0];
      if (input.name) user.name = input.name;
      if (input.avatar) user.avatar = input.avatar;
      return user;
    }),
});
