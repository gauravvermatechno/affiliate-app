/**
 * User Router Tests
 * Unit tests for the user tRPC router
 */

import { describe, it, expect, beforeEach } from "vitest";
import { createCallerFactory } from "@/server/api/trpc";
import { appRouter } from "@/server/api/root";

// Create a test caller
const createCaller = createCallerFactory(appRouter);

describe("User Router", () => {
  let caller: ReturnType<typeof createCaller>;

  beforeEach(() => {
    caller = createCaller({
      headers: new Headers(),
    });
  });

  describe("getAll", () => {
    it("should return array of users", async () => {
      const users = await caller.user.getAll();

      expect(Array.isArray(users)).toBe(true);
      expect(users.length).toBeGreaterThan(0);
      expect(users[0]).toHaveProperty("id");
      expect(users[0]).toHaveProperty("name");
      expect(users[0]).toHaveProperty("email");
      expect(users[0]).toHaveProperty("role");
    });
  });

  describe("getById", () => {
    it("should return a user by id", async () => {
      const user = await caller.user.getById({ id: "1" });

      expect(user).toBeDefined();
      expect(user.id).toBe("1");
      expect(user.name).toBeDefined();
      expect(user.email).toBeDefined();
    });

    it("should throw error for non-existent user", async () => {
      await expect(
        caller.user.getById({ id: "non-existent" })
      ).rejects.toThrow("User not found");
    });
  });

  describe("getProfile", () => {
    it("should return user profile", async () => {
      const profile = await caller.user.getProfile();

      expect(profile).toBeDefined();
      expect(profile.id).toBeDefined();
      expect(profile.name).toBeDefined();
      expect(profile.email).toBeDefined();
    });
  });

  describe("updateProfile", () => {
    it("should update user name", async () => {
      const updated = await caller.user.updateProfile({
        name: "Updated Name",
      });

      expect(updated.name).toBe("Updated Name");
    });

    it("should update user avatar", async () => {
      const updated = await caller.user.updateProfile({
        avatar: "https://example.com/avatar.png",
      });

      expect(updated.avatar).toBe("https://example.com/avatar.png");
    });
  });
});
