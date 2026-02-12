/**
 * Example Router
 * Demonstrates basic tRPC router patterns with queries and mutations
 */

import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "../trpc";

// Example in-memory data store (replace with database in production)
let posts = [
  { id: "1", title: "Hello World", content: "This is the first post", createdAt: new Date() },
  { id: "2", title: "Getting Started with tRPC", content: "Learn how to use tRPC", createdAt: new Date() },
];

export const exampleRouter = createTRPCRouter({
  /**
   * Hello query - simple greeting endpoint
   */
  hello: publicProcedure
    .input(z.object({ name: z.string().optional() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.name ?? "World"}!`,
        timestamp: new Date().toISOString(),
      };
    }),

  /**
   * Get all posts
   */
  getPosts: publicProcedure.query(() => {
    return posts;
  }),

  /**
   * Get a single post by ID
   */
  getPostById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => {
      const post = posts.find((p) => p.id === input.id);
      if (!post) {
        throw new Error("Post not found");
      }
      return post;
    }),

  /**
   * Create a new post
   */
  createPost: publicProcedure
    .input(
      z.object({
        title: z.string().min(1, "Title is required"),
        content: z.string().min(1, "Content is required"),
      })
    )
    .mutation(({ input }) => {
      const newPost = {
        id: String(posts.length + 1),
        title: input.title,
        content: input.content,
        createdAt: new Date(),
      };
      posts.push(newPost);
      return newPost;
    }),

  /**
   * Delete a post by ID
   */
  deletePost: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const index = posts.findIndex((p) => p.id === input.id);
      if (index === -1) {
        throw new Error("Post not found");
      }
      const deleted = posts.splice(index, 1)[0];
      return deleted;
    }),

  /**
   * Protected endpoint example - requires authentication
   */
  getSecretMessage: protectedProcedure.query(() => {
    return {
      message: "This is a secret message only for authenticated users!",
    };
  }),
});
