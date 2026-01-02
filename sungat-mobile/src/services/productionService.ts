import { supabase } from "../config/supabase";
import { logger } from "../utils/logger";

export interface ProductionHouse {
  id: string;
  name: string;
  type: string;
  location: string;
  logo: string;
  rating: number;
  description: string;
  services: string[];
}

const MOCK_PRODUCTIONS: ProductionHouse[] = [
  {
    id: "1",
    name: "Hum Films",
    type: "Production House",
    location: "Karachi",
    logo: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=200",
    rating: 4.9,
    description:
      "Leading film and TV production house in Pakistan, known for high-quality dramas and blockbuster movies.",
    services: ["Film Production", "Distribution", "Post Production"],
  },
];

interface SupabaseProductionHouse {
  id: string;
  company_name: string;
  address?: string;
  logo_url?: string;
  description?: string;
  services_offered?: string[];
}

export const productionService = {
  async getAll(): Promise<ProductionHouse[]> {
    try {
      const { data, error } = await supabase
        .from("production_houses")
        .select("*")
        .limit(10);

      if (error || !data || data.length === 0) {
        logger.warn(
          "Supabase fetch error or empty, using mock productions",
          error,
          "productionService"
        );
        return MOCK_PRODUCTIONS;
      }

      return (data as SupabaseProductionHouse[]).map((item) => ({
        id: item.id,
        name: item.company_name,
        type: "Production House",
        location: item.address || "Pakistan",
        logo:
          item.logo_url ||
          "https://ui-avatars.com/api/?name=" + item.company_name,
        rating: 4.8,
        description: item.description || "",
        services: item.services_offered || [],
      }));
    } catch (error) {
      logger.error("Error fetching productions", error, "productionService");
      return MOCK_PRODUCTIONS;
    }
  },

  async getById(id: string): Promise<ProductionHouse | null> {
    try {
      const { data, error } = await supabase
        .from("production_houses")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        return MOCK_PRODUCTIONS.find((p) => p.id === id) || null;
      }

      return {
        id: data.id,
        name: data.company_name,
        type: "Production House",
        location: data.address || "Pakistan",
        logo:
          data.logo_url ||
          "https://ui-avatars.com/api/?name=" + data.company_name,
        rating: 4.8,
        description: data.description || "",
        services: data.services_offered || [],
      };
    } catch (error) {
      logger.error(
        "Error fetching production by id",
        error,
        "productionService"
      );
      return null;
    }
  },
};
