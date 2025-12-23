import { supabase } from "../config/supabase";
import { Contract } from "../types";

export const contractService = {
  /**
   * Fetches all contracts where the current user is either the talent or the producer.
   */
  async getMyContracts(): Promise<Contract[]> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("contracts")
        .select(
          `
          *,
          producer:producer_id(full_name),
          talent:talent_id(full_name)
        `
        )
        .or(`producer_id.eq.${user.id},talent_id.eq.${user.id}`)
        .order("updated_at", { ascending: false });

      if (error) throw error;

      return (data || []).map((c) => ({
        ...c,
        producer_name: c.producer?.full_name || "Unknown Producer",
        talent_name: c.talent?.full_name || "Unknown Talent",
      }));
    } catch (error) {
      console.error("Error fetching contracts:", error);
      throw error;
    }
  },

  /**
   * Fetches a single contract by ID.
   */
  async getContractById(id: string): Promise<Contract | null> {
    try {
      const { data, error } = await supabase
        .from("contracts")
        .select(
          `
          *,
          producer:producer_id(full_name),
          talent:talent_id(full_name)
        `
        )
        .eq("id", id)
        .single();

      if (error) throw error;

      return {
        ...data,
        producer_name: data.producer?.full_name || "Unknown Producer",
        talent_name: data.talent?.full_name || "Unknown Talent",
      };
    } catch (error) {
      console.error("Error fetching contract:", error);
      return null;
    }
  },

  /**
   * Signs a contract for the current user.
   */
  async signContract(id: string): Promise<boolean> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // First check if user is talent or producer
      const { data: contract, error: fetchError } = await supabase
        .from("contracts")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError) throw fetchError;

      const updates: Partial<Contract> = {};
      if (contract.talent_id === user.id) {
        updates.talent_signed_at = new Date().toISOString();
      } else if (contract.producer_id === user.id) {
        updates.producer_signed_at = new Date().toISOString();
      } else {
        throw new Error("User not authorized to sign this contract");
      }

      // If both signed, mark as 'signed'
      if (
        (updates.talent_signed_at || contract.talent_signed_at) &&
        (updates.producer_signed_at || contract.producer_signed_at)
      ) {
        updates.status = "signed";
      }

      const { error } = await supabase
        .from("contracts")
        .update(updates)
        .eq("id", id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Error signing contract:", error);
      return false;
    }
  },
};
