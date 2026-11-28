export interface MasterSyncSnapshot {
  enabled: boolean | null;
  canRead: boolean;
  canWrite: boolean;
  errorCode: string | null;
}
