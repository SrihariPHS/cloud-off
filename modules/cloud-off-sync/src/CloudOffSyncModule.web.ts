import { registerWebModule, NativeModule } from 'expo';

// CloudOffSyncModule is not available on the web platform.
class CloudOffSyncModule extends NativeModule<{}> {}

export default registerWebModule(CloudOffSyncModule, 'CloudOffSyncModule');
