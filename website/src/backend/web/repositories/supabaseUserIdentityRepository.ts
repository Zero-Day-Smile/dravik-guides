import { supabase } from "@/integrations/supabase/client";
import {
  toSharedUserProfile,
  type SharedUserProfile,
} from "@/backend/shared/contracts/sharedUserProfile";
import type { UserIdentityRepository } from "@/backend/shared/repositories/userIdentityRepository";

export class SupabaseUserIdentityRepository implements UserIdentityRepository {
  async fetchCurrentUserProfile(): Promise<SharedUserProfile | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return null;
    }

    return this.fetchProfileByUserId(
      user.id,
      user.email ?? null,
      user.user_metadata ?? null
    );
  }

  async fetchProfileByUserId(
    userId: string,
    fallbackEmail?: string | null,
    authMetadata?: Record<string, unknown> | null
  ): Promise<SharedUserProfile | null> {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, user_id, display_name")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      return toSharedUserProfile({
        userId,
        email: fallbackEmail ?? null,
        isPremium:
          authMetadata?.isPremium === true ||
          authMetadata?.is_premium === true,
      });
    }

    return toSharedUserProfile({
      userId: data.user_id,
      email: fallbackEmail ?? null,
      isPremium:
        authMetadata?.isPremium === true ||
        authMetadata?.is_premium === true,
    });
  }
}
