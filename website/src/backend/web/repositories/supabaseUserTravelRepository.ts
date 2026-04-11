import { supabase } from "@/integrations/supabase/client";
import {
  toTripInsert,
  type CreateTripInput,
  type UserTravelRepository,
} from "@/backend/shared/repositories/userTravelRepository";

export class SupabaseUserTravelRepository implements UserTravelRepository {
  async fetchProfile(userId: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async fetchSavedDestinations(userId: string) {
    const { data, error } = await supabase
      .from("saved_destinations")
      .select("*, destinations(*, categories(name))")
      .eq("user_id", userId);

    if (error) {
      throw error;
    }

    return data;
  }

  async toggleSavedDestination(input: {
    userId: string;
    destinationId: string;
    isSaved: boolean;
  }) {
    if (input.isSaved) {
      const { error } = await supabase
        .from("saved_destinations")
        .delete()
        .eq("user_id", input.userId)
        .eq("destination_id", input.destinationId);

      if (error) {
        throw error;
      }

      return;
    }

    const { error } = await supabase.from("saved_destinations").insert({
      user_id: input.userId,
      destination_id: input.destinationId,
    });

    if (error) {
      throw error;
    }
  }

  async fetchUserTrips(userId: string) {
    const { data, error } = await supabase
      .from("trips")
      .select(
        "*, destinations(title, slug, image_url, difficulty, elevation_m, best_season, country, location)"
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  }

  async createTrip(input: CreateTripInput) {
    const { error } = await supabase.from("trips").insert(toTripInsert(input));

    if (error) {
      throw error;
    }
  }

  async updateTripStatus(input: { tripId: string; status: string }) {
    const { error } = await supabase
      .from("trips")
      .update({ status: input.status })
      .eq("id", input.tripId);

    if (error) {
      throw error;
    }
  }

  async deleteTrip(tripId: string) {
    const { error } = await supabase.from("trips").delete().eq("id", tripId);

    if (error) {
      throw error;
    }
  }
}
