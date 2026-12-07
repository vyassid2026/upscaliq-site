// Runs the installed Chrome headlessly. Set CHROME if it lives elsewhere.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const bin = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export function chrome(...args) {
  const profile = mkdtempSync(join(tmpdir(), 'brand-'));
  try {
    execFileSync(bin, ['--headless=new', `--user-data-dir=${profile}`, '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=4000', ...args], { stdio: 'ignore', timeout: 60000 });
  } finally { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
}
