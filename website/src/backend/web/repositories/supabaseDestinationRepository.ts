import { supabase } from "@/integrations/supabase/client";
import type {
  DestinationFilters,
  DestinationRepository,
} from "@/backend/shared/repositories/destinationRepository";

export class SupabaseDestinationRepository implements DestinationRepository {
  async fetchCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("name");

    if (error) {
      throw error;
    }

    return data;
  }

  async fetchDestinations(filters?: DestinationFilters) {
    let query = supabase
      .from("destinations")
      .select("*, categories(name, slug)");

    if (filters?.category) {
      query = query.eq("category_id", filters.category);
    }

    if (filters?.difficulty) {
      query = query.eq("difficulty", filters.difficulty);
    }

    if (filters?.country) {
      query = query.eq("country", filters.country);
    }

    if (filters?.featured) {
      query = query.eq("is_featured", true);
    }

    if (filters?.trending) {
      query = query.eq("is_trending", true);
    }

    if (filters?.search) {
      query = query.ilike("title", `%${filters.search}%`);
    }

    if (filters?.limit) {
      query = query.limit(filters.limit);
    }

    query = query.order("review_count", { ascending: false });

    const { data, error } = await query;

    if (error) {
      throw error;
    }

    return data;
  }

  async fetchDestinationBySlug(slug: string) {
    const { data, error } = await supabase
      .from("destinations")
      .select("*, categories(name, slug)")
      .eq("slug", slug)
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async fetchDestinationReviews(destinationId: string) {
    const { data, error } = await supabase
      .from("reviews")
      .select("*, profiles(display_name, avatar_url)")
      .eq("destination_id", destinationId)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return data;
  }
}
