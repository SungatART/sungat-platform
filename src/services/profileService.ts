import { supabase } from "../lib/supabase";
import { logger } from "../lib/logger";
import { Profile } from "../contexts/AuthContext";

export const profileService = {
  async updateProfile(userId: string, updates: Partial<Profile>) {
    try {
      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", userId);

      if (error) throw error;
      logger.info("Profile updated", { userId, updates }, "ProfileService");
    } catch (error) {
      logger.error("Error updating profile:", error, "ProfileService");
      throw error;
    }
  },

  async updatePortfolio(userId: string, images: string[]) {
    try {
      const { error } = await supabase
        .from("talent_profiles")
        .update({ portfolio_images: images })
        .eq("user_id", userId);

      if (error) throw error;
      logger.info("Portfolio updated", { userId, images }, "ProfileService");
    } catch (error) {
      logger.error("Error updating portfolio:", error, "ProfileService");
      throw error;
    }
  },

  async completeOnboarding(userId: string) {
    return this.updateProfile(userId, { onboarding_completed: true });
  },

  async uploadAvatar(userId: string, file: File) {
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${userId}-${Math.random()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("avatars").getPublicUrl(filePath);

      await this.updateProfile(userId, { avatar_url: publicUrl });
      return publicUrl;
    } catch (error) {
      logger.error("Error uploading avatar:", error, "ProfileService");
      throw error;
    }
  },
};
