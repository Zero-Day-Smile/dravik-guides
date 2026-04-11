import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import type {
  AuthRepository,
  AuthChangeSubscription,
} from "@/backend/shared/repositories/authRepository";

export class SupabaseAuthRepository implements AuthRepository {
  subscribeAuthState(listener: (user: User | null) => void): AuthChangeSubscription {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      listener(session?.user ?? null);
    });

    return {
      unsubscribe: () => subscription.unsubscribe(),
    };
  }

  async fetchCurrentUser() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    return session?.user ?? null;
  }

  async signUp(input: {
    email: string;
    password: string;
    displayName: string;
    emailRedirectTo: string;
  }) {
    return supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: { display_name: input.displayName },
        emailRedirectTo: input.emailRedirectTo,
      },
    });
  }

  async signIn(input: { email: string; password: string }) {
    return supabase.auth.signInWithPassword({
      email: input.email,
      password: input.password,
    });
  }

  async signOut() {
    await supabase.auth.signOut();
  }

  async resetPassword(input: { email: string; redirectTo: string }) {
    return supabase.auth.resetPasswordForEmail(input.email, {
      redirectTo: input.redirectTo,
    });
  }
}
