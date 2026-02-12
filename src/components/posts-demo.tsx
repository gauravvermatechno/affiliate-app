"use client";

/**
 * Posts Demo Component
 * Client component demonstrating tRPC with React Query
 */

import { PostList, CreatePostForm } from "@/features/posts";

interface PostsDemoProps {
  initialPosts?: {
    id: string;
    title: string;
    content: string;
    createdAt: Date;
  }[];
}

export function PostsDemo({ initialPosts }: PostsDemoProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <CreatePostForm />
      </div>
      <div className="lg:col-span-2">
        <PostList />
      </div>
    </div>
  );
}
