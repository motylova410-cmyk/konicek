// PostToolUse hook: po Edit/Write zformátuje upravený soubor Prettierem.
// Claude Code posílá na stdin JSON, cesta k souboru je v tool_input.file_path.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;
if (!file) process.exit(0);

// Soubory mimo projekt necháme být.
const path = relative(root, file);
if (path === '..' || path.startsWith(`..${sep}`) || isAbsolute(path)) {
  process.exit(0);
}

// Prettier voláme přímo přes Node (bez shellu a npx), takže to funguje všude.
// .prettierignore platí i tady, neznámé typy souborů se přeskočí.
const prettier = join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
const result = spawnSync(
  process.execPath,
  [prettier, '--write', '--ignore-unknown', '--', path],
  { cwd: root, encoding: 'utf8' },
);

if (result.status !== 0) {
  // Kód 2 pošle chybu zpátky Claudovi, aby ji mohl opravit.
  console.error(result.stderr || result.error?.message);
  process.exit(2);
}
