import { LocationProfile } from "../types";
import { supabase } from "../config/supabase";
import { logger } from "../utils/logger";

const MOCK_LOCATIONS: LocationProfile[] = [
  {
    id: "1",
    name: "Victorian Mansion",
    type: "Heritage Site",
    location: "Lahore",
    description: "Beautifully restored mansion with period-accurate interiors.",
    amenities: ["Power Backup", "Changing Rooms", "Parking"],
    capacity: "50-100 staff",
    images: [
      "https://images.unsplash.com/photo-1542601906960-ffba560a618a?w=800",
    ],
    priceRange: "PKR 100k / Day",
    verified: true,
    rating: 4.8,
  },
];

interface SupabaseLocation {
  id: string;
  name: string;
  location_type?: string;
  city?: string;
  description?: string;
  amenities?: string[];
  capacity?: number;
  images?: string[];
  daily_rate?: number;
}

export const locationService = {
  async getAll(): Promise<LocationProfile[]> {
    try {
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .limit(10);

      if (error || !data || data.length === 0) {
        logger.warn(
          "Supabase fetch error or empty, using mock locations",
          error,
          "locationService"
        );
        return MOCK_LOCATIONS;
      }

      return (data as SupabaseLocation[]).map((item) => ({
        id: item.id,
        name: item.name,
        type: item.location_type || "Commercial Space",
        location: item.city || "Pakistan",
        description: item.description || "",
        amenities: item.amenities || [],
        capacity: item.capacity ? `${item.capacity} staff` : "Contact for info",
        images: item.images || [],
        priceRange: item.daily_rate
          ? `PKR ${item.daily_rate.toLocaleString()} / Day`
          : "Contact for pricing",
        verified: true,
        rating: 4.8,
      }));
    } catch (error) {
      logger.error("Error fetching locations", error, "locationService");
      return MOCK_LOCATIONS;
    }
  },

  async getById(id: string): Promise<LocationProfile | null> {
    try {
      const { data, error } = await supabase
        .from("locations")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        return MOCK_LOCATIONS.find((l) => l.id === id) || null;
      }

      return {
        id: data.id,
        name: data.name,
        type: data.location_type || "Commercial Space",
        location: data.city || "Pakistan",
        description: data.description || "",
        amenities: data.amenities || [],
        capacity: data.capacity ? `${data.capacity} staff` : "Contact for info",
        images: data.images || [],
        priceRange: data.daily_rate
          ? `PKR ${data.daily_rate.toLocaleString()} / Day`
          : "Contact for pricing",
        verified: true,
        rating: 4.8,
      };
    } catch (error) {
      logger.error("Error fetching location by id", error, "locationService");
      return null;
    }
  },
};
