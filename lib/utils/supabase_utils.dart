import 'package:dravik/backend/app/repositories/supabase_user_identity_repository.dart';

Future<bool> checkIfUserIsPremium() async {
  try {
    final repository = SupabaseUserIdentityRepository();
    final profile = await repository.fetchCurrentUserProfile();
    return profile?.isPremium == true;
  } catch (error) {
    return false;
  }
}
