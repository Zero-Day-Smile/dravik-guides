import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import {
  authRepository,
  userIdentityRepository,
  userTravelRepository,
} from "@/backend/web/repositories/dependencies";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const subscription = authRepository.subscribeAuthState((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    authRepository.fetchCurrentUser().then((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    const { data, error } = await authRepository.signUp({
      email,
      password,
      displayName,
      emailRedirectTo: window.location.origin,
    });
    return { data, error };
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await authRepository.signIn({ email, password });
    return { data, error };
  };

  const signOut = async () => {
    await authRepository.signOut();
  };

  const resetPassword = async (email: string) => {
    const { data, error } = await authRepository.resetPassword({
      email,
      redirectTo: `${window.location.origin}/auth`,
    });
    return { data, error };
  };

  return { user, loading, signUp, signIn, signOut, resetPassword };
};

export const useProfile = (userId?: string) => {
  return useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => userTravelRepository.fetchProfile(userId!),
    enabled: !!userId,
  });
};

export const useSavedDestinations = (userId?: string) => {
  return useQuery({
    queryKey: ["saved_destinations", userId],
    queryFn: async () => userTravelRepository.fetchSavedDestinations(userId!),
    enabled: !!userId,
  });
};

export const useToggleSave = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, destinationId, isSaved }: { userId: string; destinationId: string; isSaved: boolean }) => {
      await userTravelRepository.toggleSavedDestination({
        userId,
        destinationId,
        isSaved,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved_destinations"] });
    },
  });
};

export const useUserTrips = (userId?: string) => {
  return useQuery({
    queryKey: ["trips", userId],
    queryFn: async () => userTravelRepository.fetchUserTrips(userId!),
    enabled: !!userId,
  });
};

export const useCreateTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      userId: string;
      title: string;
      description?: string;
      destinationId?: string;
      startDate?: string;
      endDate?: string;
      status?: string;
      notes?: string;
      isPublic?: boolean;
    }) => {
      await userTravelRepository.createTrip(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
};

export const useUpdateTripStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ tripId, status }: { tripId: string; status: string }) => {
      await userTravelRepository.updateTripStatus({ tripId, status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
};

export const useDeleteTrip = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tripId: string) => {
      await userTravelRepository.deleteTrip(tripId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
};

export const useSharedProfile = () => {
  return useQuery({
    queryKey: ["shared_profile"],
    queryFn: async () => userIdentityRepository.fetchCurrentUserProfile(),
  });
};
