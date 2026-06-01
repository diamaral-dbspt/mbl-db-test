import fs from 'node:fs';
import path from 'node:path';

export function loadSqlScript(relativePath: string): string {
  return fs.readFileSync(
    path.resolve(__dirname, 'scripts', relativePath),
    'utf-8'
  );
}