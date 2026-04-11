class FrontendLock {
  const FrontendLock._();

  // Lock app startup to bundled exact frontend by default.
  // Keep this true unless you intentionally migrate app startup.
  static const bool useExactBundledFrontend = true;

  // Keep app and website frontend folders separated while sharing backend data.
  static const bool enforcePlatformFrontendSeparation = true;

  // Shared backend contracts must be used for cross-platform user data.
  static const bool enforceSharedBackendContracts = true;
}
