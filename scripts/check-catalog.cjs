const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const targets = require('../config/app-targets.json');
const catalog = fs.readFileSync(path.join(root, 'src/domain/catalog.ts'), 'utf8');
const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const ids = Array.from(catalog.matchAll(/createServiceId\('([^']+)'\)/g), (match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

if (duplicateIds.length > 0) {
  throw new Error(`Duplicate service ids: ${duplicateIds.join(', ')}`);
}

if ((catalog.match(/kind: 'androidMasterSync'/g) ?? []).length !== 1) {
  throw new Error('The catalog must contain exactly one Android master-sync control.');
}

for (const appName of Object.keys(targets.androidPackages)) {
  if (!catalog.includes(`appTargets.androidPackages.${appName}`)) {
    throw new Error(`Android package target missing from catalog: ${appName}`);
  }
}

for (const appName of Object.keys(targets.iosSchemes)) {
  if (!catalog.includes(`appTargets.iosSchemes.${appName}`)) {
    throw new Error(`iOS scheme target missing from catalog: ${appName}`);
  }
}

const sourceFiles = fs
  .readdirSync(path.join(root, 'src'), { recursive: true })
  .filter((file) => file.endsWith('.ts') || file.endsWith('.tsx'))
  .map((file) => fs.readFileSync(path.join(root, 'src', file), 'utf8'))
  .join('\n');

if (sourceFiles.includes('App-Prefs:') || sourceFiles.includes("openURL('settings:")) {
  throw new Error('Private iOS Settings URL schemes are not allowed.');
}

const forbiddenDependencies = [
  '@sentry/react-native',
  '@vercel/analytics',
  'posthog-react-native',
  'react-native-google-analytics',
];
const dependencyNames = Object.keys({
  ...packageJson.dependencies,
  ...packageJson.devDependencies,
});
const forbidden = dependencyNames.filter((name) => forbiddenDependencies.includes(name));

if (forbidden.length > 0) {
  throw new Error(`Analytics dependencies are not allowed: ${forbidden.join(', ')}`);
}

console.log(`Catalog OK: ${ids.length} unique services, one real Android integration.`);
