export type MaintenancePhaseId = 'prepare' | 'deploy' | 'verify' | 'restore';

export interface MaintenanceContext {
  siteName: string;
  hasExplicitSite: boolean;
  sourceLabel: string;
  returnUrl: string | null;
  reason: string;
  etaMinutes: number | null;
  etaTimestamp: number | null;
  etaLabel: string;
  activePhase: MaintenancePhaseId;
  contactValue: string | null;
  contactHref: string | null;
}

export interface MaintenanceStage {
  id: MaintenancePhaseId;
  stepNumber: string;
  japaneseTag: string;
  title: string;
  description: string;
}
