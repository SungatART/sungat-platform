export interface Profile {
  id: string;
  role:
    | "client"
    | "talent"
    | "production_house"
    | "location_provider"
    | "admin";
  full_name: string;
  phone: string | null;
  city: string | null;
  bio: string | null;
  avatar_url: string | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  userType: "talent" | "producer" | "location" | "production";
}

export interface TalentProfile {
  id: string;
  name: string;
  category: string;
  location: string;
  bio: string;
  skills: string[];
  experience: string;
  avatar: string;
  portfolio: string[];
  verified: boolean;
  rating: number;
  reviewCount: number;
}

export interface LocationProfile {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string;
  amenities: string[];
  capacity: string;
  images: string[];
  priceRange: string;
  verified: boolean;
  rating: number;
}

export interface ProductionCompany {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string;
  services: string[];
  portfolio: string[];
  logo: string;
  verified: boolean;
  rating: number;
}

export interface CastingCall {
  id: string;
  title: string;
  productionCompany: string;
  type: string;
  description: string;
  requirements: string[];
  location: string;
  deadline: string;
  compensation: string;
  status: "open" | "closed";
  postedDate: string;
  producerId?: string;
}

export interface Message {
  id: string;
  senderId: string;
  conversationId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Contract {
  id: string;
  project_id?: string;
  producer_id: string;
  talent_id: string;
  title: string;
  content: string;
  status: "draft" | "sent" | "signed" | "cancelled";
  producer_signed_at?: string;
  talent_signed_at?: string;
  amount?: number;
  currency: string;
  created_at: string;
  updated_at: string;
  // Join fields
  producer_name?: string;
  talent_name?: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  currency: string;
  easypaisa_number?: string;
  jazzcash_number?: string;
}

export interface Transaction {
  id: string;
  wallet_id: string;
  amount: number;
  type: "deposit" | "withdrawal" | "payment" | "payout";
  method: "easypaisa" | "jazzcash" | "bank_transfer" | "internal";
  status: "pending" | "completed" | "failed" | "cancelled";
  description: string;
  created_at: string;
}

export interface Application {
  id: string;
  casting_call_id: string;
  applicant_id: string;
  status: "pending" | "reviewed" | "shortlisted" | "rejected" | "hired";
  note?: string;
  created_at: string;
  updated_at: string;
  // Join fields
  casting_call_title?: string;
  production_company?: string;
}

export type MainTabParamList = {
  Home: undefined;
  Explore: { tab?: "talent" | "locations" | "productions" };
  Community: undefined;
  Opportunities: undefined;
  Messages: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  MainTabs:
    | {
        [K in keyof MainTabParamList]: {
          screen: K;
          params?: MainTabParamList[K];
        };
      }[keyof MainTabParamList]
    | undefined;
  TalentDetail: { id: string };
  LocationDetail: { id: string };
  ProductionDetail: { id: string };
  CastingCallDetail: { id: string };
  Chat: { conversationId: string; name: string; avatar?: string };
  Community: undefined;
  EditProfile: undefined;
  PortfolioManagement: undefined;
  IdentityVerification: undefined;
  Notifications: undefined;
  AddTalent: undefined;
  Contracts: undefined;
  ContractDetail: { id: string };
  Payments: undefined;
  Withdraw: { method: "easypaisa" | "jazzcash" };
  MyApplications: undefined;
  SocialConnections: undefined;
  CreatePost: undefined;
};
