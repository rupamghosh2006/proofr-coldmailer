const fs = require('node:fs');
const path = require('node:path');

// Publish only the files the browser needs. Keep source documents and personal
// files out of the deployment, even if they happen to be in the project root.
const output = path.join(__dirname, 'dist');
const assets = [
  'index.html', 'style.css', 'onboarding.css', 'app.js', 'draft.js',
  'founders.js', 'original-founders.js', 'resume-parser.js'
];
fs.mkdirSync(output, { recursive: true });
for (const asset of assets) {
  fs.copyFileSync(path.join(__dirname, asset), path.join(output, asset));
}
for (const asset of ['pdf.mjs', 'pdf.worker.mjs']) {
  fs.copyFileSync(path.join(__dirname, 'node_modules', 'pdfjs-dist', 'build', asset), path.join(output, asset));
}
console.log(`Built ${assets.length + 2} static files in dist/`);
