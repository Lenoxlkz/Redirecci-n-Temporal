export type MaintenancePhaseId = 'prepare' | 'deploy' | 'verify' | 'restore';

export type ServerFormat =
  | 'nginx'
  | 'cloudflare'
  | 'apache'
  | 'vercel'
  | 'netlify'
  | 'html';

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

export interface RedirectUrlOptions {
  site?: string;
  returnUrl?: string;
  phase?: MaintenancePhaseId;
  eta?: string;
  reason?: string;
  contact?: string;
}

export interface ServerSnippetResult {
  title: string;
  filename: string;
  note: string;
  code: string;
}

export interface SitePreset {
  label: string;
  site: string;
  returnUrl: string;
  phase: MaintenancePhaseId;
  eta: string;
  reason: string;
}
