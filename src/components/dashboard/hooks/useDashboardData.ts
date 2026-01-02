/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import {
  dashboardService,
  AgencyTask,
} from "../../../services/dashboardService";
import { matchingService } from "../../../services/matchingService";
import { calendarService } from "../../../services/calendarService";
import { logger } from "../../../lib/logger";
import type { Application } from "../../ApplicationTracker";
import type { CastingCall } from "../../CastingCallBoard";
import type { CalendarEvent } from "../../Calendar";
import type { Conversation } from "../../MessagingSystem";

interface Contract {
  id: string;
  title: string;
  status: "draft" | "sent" | "signed" | "cancelled";
  content: string;
  producer_id: string;
  talent_id: string;
  producer_name?: string;
  talent_name?: string;
  amount?: number | null;
  currency: string;
  updated_at: string;
  talent_signed_at?: string | null;
  producer_signed_at?: string | null;
}

interface DashboardData {
  castingCalls: CastingCall[];
  applications: Application[];
  tasks: AgencyTask[];
  contracts: Contract[];
  conversations: Conversation[];
  calendarEvents: CalendarEvent[];
  streak: {
    current: number;
    best: number;
    dedIndex: number;
    lastActive: string;
  };
  recommendedMatches: Array<{
    id: string;
    title: string;
    subtitle: string;
    location: string;
    score: number;
    tags: string[];
    image?: string;
  }>;
  aiTransmissions: Array<{
    id: string;
    sender: string;
    summary: string;
    unreadCount: number;
    project?: string;
  }>;
  loading: boolean;
  error: Error | null;
}

/**
 * Custom hook for managing all dashboard data
 * Centralizes data fetching, caching, and state management
 */
export function useDashboardData(userType: "talent" | "producer") {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData>({
    castingCalls: [],
    applications: [],
    tasks: [],
    contracts: [],
    conversations: [],
    calendarEvents: [],
    streak: {
      current: 0,
      best: 0,
      dedIndex: 0,
      lastActive: new Date().toISOString(),
    },
    recommendedMatches: [],
    aiTransmissions: [],
    loading: true,
    error: null,
  });

  const fetchDashboardData = useCallback(async () => {
    if (!user) return;

    setData((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Fetch all data in parallel with error resilience
      const results = await Promise.allSettled([
        dashboardService.getCastingCalls(),
        userType === "producer"
          ? dashboardService.getProducerApplications(user.id)
          : dashboardService.getMyApplications(user.id),
        dashboardService.getTasks(user.id),
        dashboardService.getMyContracts(user.id),
        dashboardService.getStreak(user.id),
        dashboardService.getConversations(user.id),
        userType === "talent"
          ? matchingService.getRecommendedOpportunities(user.id)
          : Promise.resolve([]),
        calendarService.getEvents(user.id),
      ]);

      // Extract successful results
      const callsData =
        results[0].status === "fulfilled" ? results[0].value : [];
      const appsData =
        results[1].status === "fulfilled" ? results[1].value : [];
      const tasksData =
        results[2].status === "fulfilled" ? results[2].value : [];
      const contractsData =
        results[3].status === "fulfilled" ? results[3].value : [];
      const streakData =
        results[4].status === "fulfilled" ? results[4].value : null;
      const convsData =
        results[5].status === "fulfilled" ? results[5].value : [];
      const recData = results[6].status === "fulfilled" ? results[6].value : [];
      const eventsData =
        results[7].status === "fulfilled" ? results[7].value : [];

      // Log any failures
      if (results.some((r) => r.status === "rejected")) {
        logger.warn(
          "Some dashboard data failed to load",
          results.filter((r) => r.status === "rejected"),
          "useDashboardData"
        );
      }

      // Map and process data
      const mappedCalls = mapCastingCalls(callsData, recData);
      const mappedApps = mapApplications(appsData);
      const mappedContracts = mapContracts(contractsData);
      const mappedConvs = mapConversations(convsData, user.id);
      const mappedStreak = mapStreak(streakData);

      // Get recommendations and AI summaries
      const recommendedMatches = await getRecommendations(
        userType,
        user.id,
        recData
      );
      const aiTransmissions = getAITransmissions(convsData);

      setData({
        castingCalls: mappedCalls,
        applications: mappedApps,
        tasks: tasksData,
        contracts: mappedContracts,
        conversations: mappedConvs,
        calendarEvents: eventsData,
        streak: mappedStreak,
        recommendedMatches,
        aiTransmissions,
        loading: false,
        error: null,
      });

      // Update streak on dashboard visit
      dashboardService.updateStreak(user.id);
    } catch (error) {
      logger.error(
        "Critical dashboard data fetch error",
        error,
        "useDashboardData"
      );
      setData((prev) => ({
        ...prev,
        loading: false,
        error: error as Error,
      }));
    }
  }, [user, userType]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const refetch = useCallback(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return { ...data, refetch };
}

// Helper mapping functions
function mapCastingCalls(callsData: any[], recData: any[]): CastingCall[] {
  const mappedRecs = (recData || []).map((c: any) => ({
    ...mapSingleCastingCall(c),
    isRecommended: true,
  }));

  const mappedCalls = (callsData || []).map(mapSingleCastingCall);
  const recIds = new Set(mappedRecs.map((r) => r.id));
  const nonRecCalls = mappedCalls.filter((c) => !recIds.has(c.id));

  return [...mappedRecs, ...nonRecCalls];
}

function mapSingleCastingCall(call: any): CastingCall {
  return {
    id: call.id,
    title: call.title,
    productionCompany:
      call.production_houses?.company_name || "Production House",
    projectType: call.project_type || "film",
    roles: (call.requirements || []).map((req: string) => ({
      name: "Role",
      description: req,
      requirements: [],
      compensation: "Contact for details",
    })),
    location: call.location || "Remote",
    applicationDeadline: call.deadline ? new Date(call.deadline) : new Date(),
    description: call.description || "",
    requirements: call.requirements || [],
    postedDate: new Date(call.created_at),
    status: call.status === "open" ? "open" : "closed",
    isRecommended: false,
  };
}

function mapApplications(appsData: any[]): Application[] {
  return (appsData || []).map((app: any) => ({
    id: app.id,
    projectTitle: app.casting_calls?.title || "Unknown Project",
    role: "Applicant",
    company:
      app.casting_calls?.production_houses?.company_name || "Production House",
    appliedDate: new Date(app.created_at),
    status: mapApplicationStatus(app.status),
    contactPerson: "Casting Director",
  }));
}

function mapApplicationStatus(status: string): Application["status"] {
  if (status === "reviewed") return "reviewing";
  if (status === "hired") return "accepted";
  return status as Application["status"];
}

function mapContracts(contractsData: any[]): Contract[] {
  return (contractsData || []).map((contract: any) => ({
    ...contract,
    producer_name: contract.producer?.full_name || "Unknown Producer",
    talent_name: contract.talent?.full_name || "Unknown Talent",
  }));
}

function mapConversations(convsData: any[], userId: string): Conversation[] {
  return (convsData || []).map((c: any) => {
    const conv = c.conversation;
    const otherUser = c.user;
    const lastMsg = Array.isArray(conv?.messages) ? conv.messages[0] : null;

    return {
      id: conv?.id || "err",
      participantId: otherUser?.id || "0",
      participantName: otherUser?.full_name || "System",
      participantAvatar: otherUser?.avatar_url || undefined,
      participantRole: otherUser?.role,
      projectContext: conv?.title || "General",
      unreadCount: c.unread_count || 0,
      lastMessage: lastMsg
        ? {
            id: "msg-" + conv.id,
            senderId: lastMsg.sender_id,
            senderName:
              lastMsg.sender_id === userId ? "You" : otherUser.full_name,
            content: lastMsg.content,
            timestamp: new Date(lastMsg.created_at),
            read: lastMsg.is_read,
          }
        : undefined,
    };
  });
}

function mapStreak(streakData: any) {
  if (!streakData) {
    return {
      current: 0,
      best: 0,
      dedIndex: 0,
      lastActive: new Date().toISOString(),
    };
  }

  return {
    current: streakData.streak_count || 0,
    best: streakData.streak_count || 0,
    dedIndex: Math.min(
      100,
      Math.round(((streakData.streak_count || 0) / 30) * 100)
    ),
    lastActive: new Date().toISOString(),
  };
}

async function getRecommendations(
  userType: "talent" | "producer",
  _userId: string,
  recData: any[]
) {
  if (userType === "talent") {
    return (recData || []).slice(0, 3).map((m: any) => ({
      id: m.id,
      title: m.title,
      subtitle: m.production_houses?.company_name || "Production",
      location: m.location || "Pakistan",
      score: 85 + Math.floor(Math.random() * 10),
      tags: [m.project_type || "Opportunity", "Top Match"],
      image: m.image_url || undefined,
    }));
  }

  return [];
}

function getAITransmissions(convsData: any[]) {
  const unread = (convsData || []).filter((c: any) => c.unread_count > 0);
  return unread.slice(0, 2).map((c: any) => ({
    id: c.conversation.id,
    sender: c.user.full_name,
    summary:
      c.conversation.messages[0]?.content || "Review pending transmission...",
    unreadCount: c.unread_count,
    project: c.conversation.title || "General",
  }));
}
