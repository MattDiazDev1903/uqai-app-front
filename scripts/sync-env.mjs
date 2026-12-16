import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const envPath = resolve(rootDir, '.env');
const envDir = resolve(rootDir, 'src/environments');

let apiBaseUrl = 'http://localhost:8080/api';

if (existsSync(envPath)) {
  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key === 'API_BASE_URL' && value) {
      apiBaseUrl = value;
    }
  }
}

mkdirSync(envDir, { recursive: true });

writeFileSync(
  resolve(envDir, 'environment.development.ts'),
  `export const environment = {\n  production: false,\n  apiBaseUrl: '${apiBaseUrl}',\n};\n`,
  'utf8'
);

writeFileSync(
  resolve(envDir, 'environment.ts'),
  `export const environment = {\n  production: true,\n  apiBaseUrl: '${apiBaseUrl}',\n};\n`,
  'utf8'
);

console.log(`[env:sync] API_BASE_URL=${apiBaseUrl}`);
