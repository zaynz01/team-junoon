import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const BANNED_PATTERNS = [
  { pattern: /self-?funded/i, name: 'self-funded' },
  { pattern: /fund the entire/i, name: 'fund the entire' },
  { pattern: /fund(ing)? (it )?ourselves/i, name: 'fund ourselves' },
  { pattern: /guaranteed/i, name: 'guaranteed' },
  { pattern: /\bVIP\b/i, name: 'VIP presence' },
  { pattern: /every gram/i, name: 'every gram' },
  { pattern: /the physics are exact/i, name: 'physics are exact' },
  { pattern: /Cd:\s*0\.24/, name: 'Cd: 0.24' },
  { pattern: /Cl:\s*[−-]?1\.8/, name: 'Cl: -1.8' },
  { pattern: /FLOW:\s*LAMINAR/i, name: 'FLOW: LAMINAR' },
  { pattern: /SYS\.ONLINE/i, name: 'SYS.ONLINE' },
  { pattern: /±\s*0\.1\s*mm/i, name: '±0.1mm tolerance' },
];

const SCAN_DIRS = ['app', 'components', 'content'];
const EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.json'];

let failures = 0;

function scanDir(dir) {
  const fullPath = path.join(rootDir, dir);
  if (!fs.existsSync(fullPath)) return;

  const entries = fs.readdirSync(fullPath, { withFileTypes: true });
  for (const entry of entries) {
    const entryPath = path.join(fullPath, entry.name);
    if (entry.isDirectory()) {
      scanDir(path.join(dir, entry.name));
    } else if (EXTENSIONS.includes(path.extname(entry.name))) {
      // Exclude check-claims script itself or rulebook reference
      if (entry.name === 'rulebook.ts' || entry.name === 'check-claims.mjs') continue;

      const content = fs.readFileSync(entryPath, 'utf8');
      const lines = content.split('\n');

      lines.forEach((line, lineIdx) => {
        // Skip comment lines explaining claims check
        if (line.trim().startsWith('//') && line.includes('BANNED_PATTERNS')) return;

        for (const { pattern, name } of BANNED_PATTERNS) {
          if (pattern.test(line)) {
            console.error(`❌ Claim violation [${name}] at ${path.relative(rootDir, entryPath)}:${lineIdx + 1}`);
            console.error(`   "${line.trim()}"`);
            failures++;
          }
        }
      });
    }
  }
}

console.log('🔍 Running check-claims policy verification...');
for (const dir of SCAN_DIRS) {
  scanDir(dir);
}

if (failures > 0) {
  console.error(`\n❌ Found ${failures} claim violation(s). Build aborted per SPEC.md policy.`);
  process.exit(1);
} else {
  console.log('✅ All content verified against factual claims policy. 0 violations found.\n');
  process.exit(0);
}
