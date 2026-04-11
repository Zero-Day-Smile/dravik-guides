import type { SharedUserProfile } from "@/backend/shared/contracts/sharedUserProfile";
import type { UserIdentityRepository } from "@/backend/shared/repositories/userIdentityRepository";

export type CrossPlatformSyncSnapshot = {
  profile: SharedUserProfile | null;
  syncedAtIso: string;
  source: "supabase";
};

export class CrossPlatformSyncService {
  constructor(private readonly userIdentityRepository: UserIdentityRepository) {}

  async syncNow(): Promise<CrossPlatformSyncSnapshot> {
    const profile = await this.userIdentityRepository.fetchCurrentUserProfile();

    return {
      profile,
      syncedAtIso: new Date().toISOString(),
      source: "supabase",
    };
  }
}
