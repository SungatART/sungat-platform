import { supabase } from "../config/supabase";
import { decode } from "base64-arraybuffer";
import { logger } from "../utils/logger";

export const uploadService = {
  /**
   * Uploads an image to Supabase Storage.
   * @param bucketName The name of the storage bucket (e.g., 'avatars', 'portfolio').
   * @param filePath The path where the file should be stored (e.g., 'user_id/profile.jpg').
   * @param base64Data The base64 encoded string of the image file.
   * @param contentType The MIME type of the file (e.g., 'image/jpeg').
   */
  async uploadImage(
    bucketName: string,
    filePath: string,
    base64Data: string,
    contentType: string = "image/jpeg"
  ) {
    try {
      logger.debug(
        `Starting upload to bucket: ${bucketName}, path: ${filePath}`,
        null,
        "uploadService"
      );

      // Strip base64 prefix if present (common in web/expo-image-picker)
      const base64Clean = base64Data.includes(";base64,")
        ? base64Data.split(";base64,")[1]
        : base64Data;

      const { error } = await supabase.storage
        .from(bucketName)
        .upload(filePath, decode(base64Clean), {
          contentType,
          upsert: true,
        });

      if (error) {
        logger.error("Supabase Storage Error", error, "uploadService");
        throw error;
      }

      logger.debug(
        "Upload successful, fetching public URL...",
        null,
        "uploadService"
      );
      const {
        data: { publicUrl },
      } = supabase.storage.from(bucketName).getPublicUrl(filePath);

      logger.debug(`File public URL: ${publicUrl}`, null, "uploadService");
      return publicUrl;
    } catch (error) {
      logger.error("Upload service failed", error, "uploadService");
      throw error;
    }
  },

  /**
   * Helper to generate a unique file path for a user's upload.
   */
  generateFilePath(userId: string, folder: string, fileName: string) {
    const timestamp = Date.now();
    const extension = fileName.split(".").pop() || "jpg";
    return `${userId}/${folder}/${timestamp}.${extension}`;
  },
};
