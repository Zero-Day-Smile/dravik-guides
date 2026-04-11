class SharedUserProfile {
  const SharedUserProfile({
    required this.userId,
    required this.email,
    required this.isPremium,
  });

  final String userId;
  final String? email;
  final bool isPremium;

  factory SharedUserProfile.fromSupabase({
    required String fallbackUserId,
    required String? email,
    required Map<String, dynamic>? profileRow,
    required Map<String, dynamic>? authMetadata,
  }) {
    final metadataPremium = authMetadata?['isPremium'] == true ||
        authMetadata?['is_premium'] == true;

    return SharedUserProfile(
      userId: (profileRow?['user_id']?.toString().isNotEmpty ?? false)
          ? profileRow!['user_id'].toString()
          : (profileRow?['id']?.toString().isNotEmpty ?? false)
            ? profileRow!['id'].toString()
          : fallbackUserId,
      email: email,
      isPremium: metadataPremium ||
          profileRow?['is_premium'] == true ||
          profileRow?['isPremium'] == true,
    );
  }
}
