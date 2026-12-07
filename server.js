const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
http.createServer((req, res) => {
  const files = {'/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/draft.js': ['draft.js', 'text/javascript'], '/founders.js': ['founders.js', 'text/javascript'], '/original-founders.js': ['original-founders.js', 'text/javascript'], '/resume-parser.js': ['resume-parser.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'], '/onboarding.css': ['onboarding.css', 'text/css']};
  const asset = req.url.split('?')[0];
  const pdfAssets = {'/pdf.mjs': 'pdf.mjs', '/pdf.worker.mjs': 'pdf.worker.mjs'};
  if (pdfAssets[asset]) {
    return fs.readFile(path.join(root, 'node_modules', 'pdfjs-dist', 'build', pdfAssets[asset]), (err, data) => {
      if (err) { res.writeHead(500); return res.end('PDF parser unavailable. Run npm install.'); }
      res.writeHead(200, {'Content-Type': 'text/javascript; charset=utf-8', 'X-Content-Type-Options': 'nosniff'}); res.end(data);
    });
  }
  const item = files[asset];
  if (!item) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(root, item[0]), (err, data) => {
    if (err) { res.writeHead(500); return res.end('Server error'); }
    res.writeHead(200, {'Content-Type': item[1] + '; charset=utf-8', 'X-Content-Type-Options': 'nosniff'}); res.end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log('Open http://localhost:' + (process.env.PORT || 3000)));
