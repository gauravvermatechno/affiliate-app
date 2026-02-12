/**
 * Posts Hook
 * Custom hook for managing posts with tRPC and React Query
 */

"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { toast } from "sonner";

/**
 * Hook to fetch all posts
 */
export function usePosts() {
  const trpc = useTRPC();

  return useQuery(trpc.example.getPosts.queryOptions());
}

/**
 * Hook to fetch a single post by ID
 */
export function usePost(id: string) {
  const trpc = useTRPC();

  return useQuery(trpc.example.getPostById.queryOptions({ id }));
}

/**
 * Hook to create a new post
 */
export function useCreatePost() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.example.createPost.mutationOptions({
      onSuccess: () => {
        // Invalidate posts query to refetch
        queryClient.invalidateQueries({ queryKey: [["example", "getPosts"]] });
        toast.success("Post created successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to create post: ${error.message}`);
      },
    })
  );
}

/**
 * Hook to delete a post
 */
export function useDeletePost() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  return useMutation(
    trpc.example.deletePost.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [["example", "getPosts"]] });
        toast.success("Post deleted successfully!");
      },
      onError: (error) => {
        toast.error(`Failed to delete post: ${error.message}`);
      },
    })
  );
}
