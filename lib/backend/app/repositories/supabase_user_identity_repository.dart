import 'package:dravik/backend/shared/contracts/shared_user_profile.dart';
import 'package:dravik/backend/shared/repositories/user_identity_repository.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class SupabaseUserIdentityRepository implements UserIdentityRepository {
  SupabaseUserIdentityRepository({SupabaseClient? client})
      : _client = client ?? Supabase.instance.client;

  final SupabaseClient _client;

  @override
  Future<SharedUserProfile?> fetchCurrentUserProfile() async {
    final user = _client.auth.currentUser;
    if (user == null) {
      return null;
    }

    Map<String, dynamic>? profile;
    try {
      profile = await _client
          .from('profiles')
          .select('id,user_id,display_name')
          .eq('user_id', user.id)
          .maybeSingle();
    } catch (_) {
      profile = null;
    }

    return SharedUserProfile.fromSupabase(
      fallbackUserId: user.id,
      email: user.email,
      profileRow: profile,
      authMetadata: user.userMetadata,
    );
  }
}
