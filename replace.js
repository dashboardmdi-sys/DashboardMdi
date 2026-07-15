const fs = require('fs');
let html = fs.readFileSync('clientportal.html', 'utf8');

html = html.replace(/linear-gradient\(135deg,\s*var\(--mdi-navy\)\s*0%,\s*var\(--mdi-orange\)\s*100%\)/g, 'linear-gradient(135deg, #3d3229 0%, #8b6f47 50%, #c8872f 100%)');
html = html.replace(/linear-gradient\(135deg,\s*#eab308\s*0%,\s*#d4af37\s*100%\)/g, 'linear-gradient(135deg, #3d3229 0%, #8b6f47 50%, #c8872f 100%)');
html = html.replace(/linear-gradient\(90deg,\s*var\(--mdi-navy\)\s*0%,\s*var\(--mdi-orange\)\s*100%\)/g, 'linear-gradient(90deg, #c8872f 0%, #d4a574 100%)');
html = html.replace(/linear-gradient\(135deg,\s*var\(--mdi-orange\)\s*0%,\s*#ea580c\s*100%\)/g, 'linear-gradient(135deg, #87ceeb 0%, #4a90e2 100%)');
html = html.replace('<input type="checkbox" style="margin-right: 8px; cursor: pointer; accent-color: var(--mdi-orange);">', '<input type="checkbox" id="login-remember" style="margin-right: 8px; cursor: pointer; accent-color: #c8872f;">');

fs.writeFileSync('clientportal.html', html, 'utf8');
console.log('done');
