import 'package:dravik/backend/shared/contracts/shared_user_profile.dart';
import 'package:dravik/backend/shared/repositories/user_identity_repository.dart';

class CrossPlatformSyncSnapshot {
  const CrossPlatformSyncSnapshot({
    required this.profile,
    required this.syncedAt,
    required this.source,
  });

  final SharedUserProfile? profile;
  final DateTime syncedAt;
  final String source;
}

class CrossPlatformSyncService {
  const CrossPlatformSyncService(this._userIdentityRepository);

  final UserIdentityRepository _userIdentityRepository;

  Future<CrossPlatformSyncSnapshot> syncNow() async {
    final profile = await _userIdentityRepository.fetchCurrentUserProfile();
    return CrossPlatformSyncSnapshot(
      profile: profile,
      syncedAt: DateTime.now().toUtc(),
      source: 'supabase',
    );
  }
}
