import type { User } from "@supabase/supabase-js";

export type AuthChangeSubscription = {
  unsubscribe: () => void;
};

export interface AuthRepository {
  subscribeAuthState(listener: (user: User | null) => void): AuthChangeSubscription;
  fetchCurrentUser(): Promise<User | null>;
  signUp(input: {
    email: string;
    password: string;
    displayName: string;
    emailRedirectTo: string;
  }): Promise<unknown>;
  signIn(input: { email: string; password: string }): Promise<unknown>;
  signOut(): Promise<void>;
  resetPassword(input: { email: string; redirectTo: string }): Promise<unknown>;
}
