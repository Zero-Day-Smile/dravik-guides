import { useQuery } from "@tanstack/react-query";
import type { DestinationFilters } from "@/backend/shared/repositories/destinationRepository";
import { destinationRepository } from "@/backend/web/repositories/dependencies";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => destinationRepository.fetchCategories(),
  });
};

export const useDestinations = (filters?: DestinationFilters) => {
  return useQuery({
    queryKey: ["destinations", filters],
    queryFn: async () => destinationRepository.fetchDestinations(filters),
  });
};

export const useDestination = (slug: string) => {
  return useQuery({
    queryKey: ["destination", slug],
    queryFn: async () => destinationRepository.fetchDestinationBySlug(slug),
    enabled: !!slug,
  });
};

export const useDestinationReviews = (destinationId: string) => {
  return useQuery({
    queryKey: ["reviews", destinationId],
    queryFn: async () =>
      destinationRepository.fetchDestinationReviews(destinationId),
    enabled: !!destinationId,
  });
};
