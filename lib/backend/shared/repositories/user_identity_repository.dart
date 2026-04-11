import 'package:dravik/backend/shared/contracts/shared_user_profile.dart';

abstract class UserIdentityRepository {
  Future<SharedUserProfile?> fetchCurrentUserProfile();
}
