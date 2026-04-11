export type PlatformFeature =
  | "offlineMaps"
  | "arScanner"
  | "weatherIntelligence"
  | "gearManagement"
  | "trailGuides"
  | "safetyEmergency"
  | "groupSync"
  | "tripPlanner"
  | "countryExplorer"
  | "bluetoothTools"
  | "biometrics";

const webFeatureMatrix: Record<PlatformFeature, boolean> = {
  offlineMaps: false,
  arScanner: false,
  weatherIntelligence: true,
  gearManagement: true,
  trailGuides: true,
  safetyEmergency: true,
  groupSync: false,
  tripPlanner: true,
  countryExplorer: true,
  bluetoothTools: false,
  biometrics: false,
};

export const isWebFeatureEnabled = (feature: PlatformFeature): boolean =>
  webFeatureMatrix[feature];
