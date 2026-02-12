/**
 * Shared Types
 * Common type definitions used across the application
 */

/**
 * API Response wrapper type
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Common entity with timestamps
 */
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * User type
 */
export interface User extends BaseEntity {
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "user" | "guest";
}

/**
 * Post type
 */
export interface Post extends BaseEntity {
  title: string;
  content: string;
  authorId?: string;
  published?: boolean;
}
