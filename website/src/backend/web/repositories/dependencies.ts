import { SupabaseAuthRepository } from "@/backend/web/repositories/supabaseAuthRepository";
import { SupabaseDestinationRepository } from "@/backend/web/repositories/supabaseDestinationRepository";
import { SupabaseUserIdentityRepository } from "@/backend/web/repositories/supabaseUserIdentityRepository";
import { SupabaseUserTravelRepository } from "@/backend/web/repositories/supabaseUserTravelRepository";

export const authRepository = new SupabaseAuthRepository();
export const destinationRepository = new SupabaseDestinationRepository();
export const userIdentityRepository = new SupabaseUserIdentityRepository();
export const userTravelRepository = new SupabaseUserTravelRepository();
