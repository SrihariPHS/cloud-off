const { withAndroidManifest, withInfoPlist } = require('expo/config-plugins');
const targets = require('../config/app-targets.json');

const androidPackages = Object.values(targets.androidPackages);
const iosSchemes = Object.values(targets.iosSchemes).flat();

function withCloudOff(config) {
  config = withAndroidManifest(config, (config) => {
    if (!config.modResults) {
      return config;
    }

    const manifest = config.modResults.manifest;
    const queriedPackages = new Set(
      (manifest.queries ?? []).flatMap((query) =>
        (query.package ?? []).map(
          (entry) => entry.$?.['android:name'] ?? entry.name,
        ),
      ),
    );

    for (const packageName of androidPackages) {
      if (!queriedPackages.has(packageName)) {
        queriedPackages.add(packageName);
        manifest.queries = [
          ...(manifest.queries ?? []),
          { package: [{ $: { 'android:name': packageName } }] },
        ];
      }
    }

    return config;
  });

  config = withInfoPlist(config, (config) => {
    if (!config.modResults) {
      return config;
    }

    const existing = config.modResults.LSApplicationQueriesSchemes ?? [];
    config.modResults.LSApplicationQueriesSchemes = Array.from(
      new Set([...existing, ...iosSchemes]),
    );
    return config;
  });

  return config;
}

module.exports = withCloudOff;
