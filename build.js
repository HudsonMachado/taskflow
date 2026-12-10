// Build: gera a pasta dist/ com os arquivos que o Netlify vai publicar.
const fs = require('fs');

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
fs.copyFileSync('src/index.html', 'dist/index.html');
fs.copyFileSync('src/agenda.js', 'dist/agenda.js');

console.log('Build concluído: dist/index.html e dist/agenda.js');
