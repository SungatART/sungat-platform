import { Database } from "../lib/supabase";

// ============================================================================
// Database Table Types
// ============================================================================

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type CastingCall = Database["public"]["Tables"]["casting_calls"]["Row"];
export type Application = Database["public"]["Tables"]["applications"]["Row"];
export type ProductionHouse =
  Database["public"]["Tables"]["production_houses"]["Row"];
export type Message = Database["public"]["Tables"]["messages"]["Row"];
export type Conversation = Database["public"]["Tables"]["conversations"]["Row"];
export type ConversationParticipant =
  Database["public"]["Tables"]["conversation_participants"]["Row"];

// ============================================================================
// Messaging Types
// ============================================================================

export interface MessageAttachment {
  id: string;
  url: string;
  type: "image" | "video" | "document" | "audio";
  name: string;
  size: number;
}

export interface MessageWithSender {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender?: {
    full_name: string;
    avatar_url: string | null;
  };
  attachments?: MessageAttachment[];
}

export interface ConversationParticipantWithUser {
  user: {
    id: string;
    full_name: string;
    avatar_url: string | null;
  };
  last_read_at: string | null;
}

export interface ConversationWithDetails {
  id: string;
  title: string | null;
  project_id: string | null;
  created_at: string;
  updated_at: string;
  participants: ConversationParticipantWithUser[];
  last_message?: {
    content: string;
    created_at: string;
    is_read: boolean;
    sender_id: string;
  };
}

export interface SupabaseConversationResponse {
  id: string;
  title: string | null;
  project_id: string | null;
  created_at: string;
  updated_at: string;
  conversation_participants: {
    user_id: string;
    last_read_at: string | null;
    profiles: {
      id: string;
      full_name: string;
      avatar_url: string | null;
    };
  }[];
  messages: {
    content: string;
    created_at: string;
    is_read: boolean;
    sender_id: string;
  }[];
}

// ============================================================================
// Dashboard Types
// ============================================================================

export interface CastingCallWithProduction extends CastingCall {
  production_houses: {
    company_name: string;
  } | null;
}

export interface ApplicationWithDetails extends Application {
  casting_calls: CastingCallWithProduction | null;
}

export interface DashboardStats {
  totalApplications: number;
  activeOpportunities: number;
  pendingReviews: number;
  completedProjects: number;
}

// ============================================================================
// Community Types
// ============================================================================

export interface CommunityPost {
  id: string;
  user_id: string;
  content: string;
  media_urls?: string[];
  likes_count: number;
  comments_count: number;
  created_at: string;
  updated_at: string;
  author?: {
    full_name: string;
    avatar_url: string | null;
    user_type: "talent" | "producer";
  };
}

export interface CommunityComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  author?: {
    full_name: string;
    avatar_url: string | null;
  };
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T | null;
  error: Error | null;
  status: "success" | "error" | "loading";
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ============================================================================
// Form Types
// ============================================================================

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  email: string;
  password: string;
  fullName: string;
  userType: "talent" | "producer";
}

export interface ProfileUpdateData {
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  location?: string;
  phone?: string;
  website?: string;
}

// ============================================================================
// Utility Types
// ============================================================================

export type UserType = "talent" | "producer";

export type ApplicationStatus =
  | "pending"
  | "reviewing"
  | "shortlisted"
  | "rejected"
  | "accepted";

export type CastingCallStatus = "draft" | "open" | "closed" | "filled";

// ============================================================================
// Type Guards
// ============================================================================

export function isMessageWithSender(
  message: unknown
): message is MessageWithSender {
  return (
    typeof message === "object" &&
    message !== null &&
    "id" in message &&
    "content" in message &&
    "sender_id" in message
  );
}

export function isConversationWithDetails(
  conv: unknown
): conv is ConversationWithDetails {
  return (
    typeof conv === "object" &&
    conv !== null &&
    "id" in conv &&
    "participants" in conv &&
    Array.isArray((conv as ConversationWithDetails).participants)
  );
}

export function isValidUserType(type: string): type is UserType {
  return type === "talent" || type === "producer";
}

export function isValidApplicationStatus(
  status: string
): status is ApplicationStatus {
  return [
    "pending",
    "reviewing",
    "shortlisted",
    "rejected",
    "accepted",
  ].includes(status);
}
