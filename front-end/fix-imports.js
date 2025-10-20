const fs = require('fs');
const path = require('path');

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