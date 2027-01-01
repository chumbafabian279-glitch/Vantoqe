import { cp, mkdir, access, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webDir = path.join(root, 'www');
const required = [
  'index.html',
  'styles.css',
  'desktop.css',
  'app.js',
  'media.js',
  'messaging.js',
  'site.webmanifest',
  'favicon.svg',
  'assets'
];

for (const item of required) {
  try {
    await access(path.join(root, item));
  } catch {
    throw new Error(`Cannot prepare Capacitor web assets: missing ${item} in repository root.`);
  }
}

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const item of required) {
  await cp(path.join(root, item), path.join(webDir, item), { recursive: true });
}

console.log('Current Vantoqe web app copied into www/ for Capacitor.');
