/**
 * Example Router Tests
 * Unit tests for the example tRPC router
 */

import { describe, it, expect, beforeEach } from "vitest";
import { createCallerFactory } from "@/server/api/trpc";
import { appRouter } from "@/server/api/root";

// Create a test caller
const createCaller = createCallerFactory(appRouter);

describe("Example Router", () => {
  let caller: ReturnType<typeof createCaller>;

  beforeEach(() => {
    // Create a fresh caller for each test with mock context
    caller = createCaller({
      headers: new Headers(),
    });
  });

  describe("hello", () => {
    it("should return greeting with default name", async () => {
      const result = await caller.example.hello({});

      expect(result.greeting).toBe("Hello World!");
      expect(result.timestamp).toBeDefined();
    });

    it("should return greeting with custom name", async () => {
      const result = await caller.example.hello({ name: "Claude" });

      expect(result.greeting).toBe("Hello Claude!");
      expect(result.timestamp).toBeDefined();
    });
  });

  describe("getPosts", () => {
    it("should return array of posts", async () => {
      const posts = await caller.example.getPosts();

      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
      expect(posts[0]).toHaveProperty("id");
      expect(posts[0]).toHaveProperty("title");
      expect(posts[0]).toHaveProperty("content");
    });
  });

  describe("getPostById", () => {
    it("should return a post by id", async () => {
      const post = await caller.example.getPostById({ id: "1" });

      expect(post).toBeDefined();
      expect(post.id).toBe("1");
      expect(post.title).toBeDefined();
    });

    it("should throw error for non-existent post", async () => {
      await expect(
        caller.example.getPostById({ id: "non-existent" })
      ).rejects.toThrow("Post not found");
    });
  });

  describe("createPost", () => {
    it("should create a new post", async () => {
      const newPost = await caller.example.createPost({
        title: "Test Post",
        content: "Test Content",
      });

      expect(newPost).toBeDefined();
      expect(newPost.title).toBe("Test Post");
      expect(newPost.content).toBe("Test Content");
      expect(newPost.id).toBeDefined();
      expect(newPost.createdAt).toBeDefined();
    });

    it("should reject empty title", async () => {
      await expect(
        caller.example.createPost({ title: "", content: "Content" })
      ).rejects.toThrow();
    });

    it("should reject empty content", async () => {
      await expect(
        caller.example.createPost({ title: "Title", content: "" })
      ).rejects.toThrow();
    });
  });

  describe("deletePost", () => {
    it("should delete an existing post", async () => {
      // First create a post
      const created = await caller.example.createPost({
        title: "To Delete",
        content: "Will be deleted",
      });

      // Then delete it
      const deleted = await caller.example.deletePost({ id: created.id });

      expect(deleted.id).toBe(created.id);
    });

    it("should throw error when deleting non-existent post", async () => {
      await expect(
        caller.example.deletePost({ id: "non-existent" })
      ).rejects.toThrow("Post not found");
    });
  });
});
