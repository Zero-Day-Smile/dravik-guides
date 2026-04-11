export type DestinationFilters = {
  category?: string;
  difficulty?: string;
  country?: string;
  search?: string;
  featured?: boolean;
  trending?: boolean;
  limit?: number;
};

export interface DestinationRepository {
  fetchCategories(): Promise<unknown[]>;
  fetchDestinations(filters?: DestinationFilters): Promise<unknown[]>;
  fetchDestinationBySlug(slug: string): Promise<unknown>;
  fetchDestinationReviews(destinationId: string): Promise<unknown[]>;
}
