// Re-export the native module. On web, it will be resolved to CloudOffSyncModule.web.ts
// and on native platforms to CloudOffSyncModule.ts
export { default } from './src/CloudOffSyncModule';
export * from './src/CloudOffSync.types';
