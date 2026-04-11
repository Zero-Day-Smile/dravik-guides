import type { SharedUserProfile } from "@/backend/shared/contracts/sharedUserProfile";

export interface UserIdentityRepository {
  fetchCurrentUserProfile(): Promise<SharedUserProfile | null>;
  fetchProfileByUserId(userId: string): Promise<SharedUserProfile | null>;
}
