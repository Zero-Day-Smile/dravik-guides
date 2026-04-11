import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type UserProfileRecord = Tables<"profiles">;
export type SavedDestinationRecord = Tables<"saved_destinations">;
export type TripRecord = Tables<"trips">;

export type CreateTripInput = {
  userId: string;
  title: string;
  description?: string;
  destinationId?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  notes?: string;
  isPublic?: boolean;
};

export interface UserTravelRepository {
  fetchProfile(userId: string): Promise<UserProfileRecord>;
  fetchSavedDestinations(userId: string): Promise<unknown[]>;
  toggleSavedDestination(input: {
    userId: string;
    destinationId: string;
    isSaved: boolean;
  }): Promise<void>;
  fetchUserTrips(userId: string): Promise<unknown[]>;
  createTrip(input: CreateTripInput): Promise<void>;
  updateTripStatus(input: { tripId: string; status: string }): Promise<void>;
  deleteTrip(tripId: string): Promise<void>;
}

export const toTripInsert = (input: CreateTripInput): TablesInsert<"trips"> => ({
  user_id: input.userId,
  title: input.title,
  description: input.description ?? null,
  destination_id: input.destinationId ?? null,
  start_date: input.startDate ?? null,
  end_date: input.endDate ?? null,
  status: input.status ?? "planning",
  notes: input.notes ?? null,
  is_public: input.isPublic ?? false,
});
