export type SharedUserProfile = {
  userId: string;
  email: string | null;
  isPremium: boolean;
};

export const toSharedUserProfile = (payload: {
  userId: string;
  email?: string | null;
  isPremium?: boolean | null;
}): SharedUserProfile => ({
  userId: payload.userId,
  email: payload.email ?? null,
  isPremium: payload.isPremium === true,
});
