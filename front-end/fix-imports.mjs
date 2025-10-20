import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uiDir = path.join(__dirname, 'src/components/ui');

const files = fs.readdirSync(uiDir);

files.forEach(file => {
  if (!file.endsWith('.tsx') && !file.endsWith('.ts')) return;

  const filePath = path.join(uiDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove version numbers from imports
  content = content.replace(/@[\d.]+"/g, '"');

  fs.writeFileSync(filePath, content);
});