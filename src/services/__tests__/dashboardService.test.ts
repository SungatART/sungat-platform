/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { dashboardService } from "../dashboardService";
import { supabase } from "../../lib/supabase";
import { logger } from "../../lib/logger";

// Mock dependencies
vi.mock("../../lib/supabase", () => ({
  supabase: {
    from: vi.fn(),
    auth: {
      getUser: vi.fn(),
    },
  },
  Database: {},
}));

vi.mock("../../lib/logger", () => ({
  logger: {
    error: vi.fn(),
    action: vi.fn(),
    debug: vi.fn(),
  },
}));

describe("dashboardService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getCastingCalls", () => {
    it("should fetch casting calls successfully", async () => {
      const mockData = [
        {
          id: "1",
          title: "Test Casting Call",
          production_houses: { company_name: "Test Prod" },
        },
      ];

      // Chain mock implementation
      const selectMock = vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({ data: mockData, error: null }),
      });

      const fromMock = vi.fn().mockReturnValue({
        select: selectMock,
      });

      (supabase.from as any).mockImplementation(fromMock);

      const result = await dashboardService.getCastingCalls();

      expect(supabase.from).toHaveBeenCalledWith("casting_calls");
      expect(selectMock).toHaveBeenCalledWith(
        "*, production_houses(company_name)"
      );
      expect(result).toEqual(mockData);
    });

    it("should handle errors when fetching casting calls", async () => {
      const mockError = { message: "Network error" };

      const selectMock = vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({ data: null, error: mockError }),
      });

      const fromMock = vi.fn().mockReturnValue({
        select: selectMock,
      });

      (supabase.from as any).mockImplementation(fromMock);

      await expect(dashboardService.getCastingCalls()).rejects.toEqual(
        mockError
      );
      expect(logger.error).toHaveBeenCalled();
    });
  });

  describe("toggleTask", () => {
    it("should toggle task completion", async () => {
      const taskId = "task-1";
      const completed = true;

      const eqMock = vi.fn().mockResolvedValue({ error: null });
      const updateMock = vi.fn().mockReturnValue({
        eq: eqMock,
      });
      const fromMock = vi.fn().mockReturnValue({
        update: updateMock,
      });

      (supabase.from as any).mockImplementation(fromMock);

      await dashboardService.toggleTask(taskId, completed);

      expect(supabase.from).toHaveBeenCalledWith("agency_tasks");
      expect(updateMock).toHaveBeenCalledWith({ completed });
      expect(eqMock).toHaveBeenCalledWith("id", taskId);
      expect(logger.action).toHaveBeenCalledWith(
        "Task toggled",
        { taskId, completed },
        "dashboardService"
      );
    });
  });
});
