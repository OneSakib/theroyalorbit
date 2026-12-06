import fs from 'fs';
const [,, src, outdir] = process.argv;
let h = fs.readFileSync(src, 'utf8');
h = h.slice(h.indexOf('<body'));
h = h.replace(/<script[\s\S]*?<\/script>/g, '');
const body = h.replace(/^<body[^>]*>/, '').replace(/<\/body>[\s\S]*$/, '');
let j = body;
// images: next/image -> plain img with direct src
j = j.replace(/<img\b([^>]*?)\/?>/g, (m, a) => {
  const get = (n) => { const k = ' ' + n + '="'; const i = (' ' + a).indexOf(k); if (i < 0) return undefined; const st = i + k.length; return (' ' + a).slice(st, (' ' + a).indexOf('"', st)); };
  let s = get('src') || '';
  const u = s.match(/url=([^&]+)/); if (u) s = decodeURIComponent(u[1]);
  const cls = get('class'); const alt = get('alt') || '';
  const fill = /data-nimg="fill"/.test(a);
  let out = `<img src="${s}" alt="${alt}"`;
  if (cls) out += ` class="${cls}"`;
  out += ' loading="lazy"';
  if (!fill && get('width')) out += ` width="${get('width')}" height="${get('height')}"`;
  if (fill) out += ' style="position:absolute;height:100%;width:100%;left:0;top:0"';
  return out + ' />';
});
fs.writeFileSync(outdir + '/body.html', j);

// ---- JSX conversion ----
let x = j.replace(/ style="position:absolute;height:100%;width:100%;left:0;top:0"/g, '');
x = x.replace(/ class="/g, ' className="').replace(/ for="/g, ' htmlFor="')
  .replace(/ tabindex=/g, ' tabIndex=').replace(/ allowFullScreen=""/g, ' allowFullScreen')
  .replace(/ style="border:0;width:100%;height:270px"/, ' style={{border:0,width:"100%",height:270}}')
  .replace(/ style="z-index:9"/, ' style={{zIndex:9}}')
  .replace(/ (autocomplete|maxlength|colspan)=/g, (m, a) => ' ' + ({autocomplete:'autoComplete',maxlength:'maxLength',colspan:'colSpan'})[a] + '=')
  .replace(/<(input|br|hr)\b([^>]*?)\/?>/g, '<$1$2 />')
  .replace(/ required=""/g, ' required').replace(/ loading="lazy"/g, ' loading="lazy"');
const cut = (a, b) => x.slice(x.indexOf(a), b ? x.indexOf(b) : undefined);
const header = cut('<header', '<main');
const main = x.slice(x.indexOf('<main'), x.indexOf('</main>') + 7);
const rest = x.slice(x.indexOf('</main>') + 7);
fs.writeFileSync(outdir + '/header.jsx', header);
fs.writeFileSync(outdir + '/main.jsx', main);
fs.writeFileSync(outdir + '/rest.jsx', rest);
