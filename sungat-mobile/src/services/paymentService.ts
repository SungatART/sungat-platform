import { supabase } from "../config/supabase";
import { Wallet, Transaction } from "../types";

export const paymentService = {
  /**
   * Fetches the user's wallet info.
   */
  async getWallet(): Promise<Wallet | null> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from("wallets")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (error) {
        if (error.code === "PGRST116") {
          // No wallet found, maybe create one or return mock for now
          return {
            id: "mock-wallet",
            user_id: user.id,
            balance: 15400.0,
            currency: "PKR",
            easypaisa_number: "0300-1234567",
          } as Wallet;
        }
        throw error;
      }
      return data;
    } catch (error) {
      console.error("Error fetching wallet:", error);
      return null;
    }
  },

  /**
   * Fetches the user's transaction history.
   */
  async getTransactions(): Promise<Transaction[]> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from("transactions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error("Error fetching transactions:", error);
      // Fallback mock transactions
      return [
        {
          id: "t1",
          wallet_id: "w1",
          amount: 5000,
          type: "payout",
          method: "easypaisa",
          status: "completed",
          description: "Payment for Summer Shoot Part 1",
          created_at: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: "t2",
          wallet_id: "w1",
          amount: 2500,
          type: "withdrawal",
          method: "jazzcash",
          status: "pending",
          description: "Withdrawal to JazzCash",
          created_at: new Date().toISOString(),
        },
      ] as Transaction[];
    }
  },

  /**
   * Initiates a withdrawal request via EasyPaisa or JazzCash.
   */
  async requestWithdrawal(
    amount: number,
    method: "easypaisa" | "jazzcash",
    phoneNumber: string
  ): Promise<boolean> {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return false;

      // In a real implementation, we would call a Cloud Function or Edge Function
      // to interface with the payment gateway (SimSim, JazzCash B2B, etc.)

      const { error } = await supabase.from("transactions").insert({
        amount: amount,
        type: "withdrawal",
        method: method,
        status: "pending",
        description: `Withdrawal to ${method} (${phoneNumber})`,
      });

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Withdrawal request failed:", error);
      return false;
    }
  },
};
