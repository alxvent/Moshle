// Puts the song list into the page. Run from this folder: node build.js
// songs.txt holds one song per line: scene|band|title|year|Apple track number|Deezer track number|seconds to skip
// Scenes: nu, punk, emo, core, hc. The numbers are optional; without them the game searches by name. The last one is for Deezer clips that open in near silence.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, f);
const [songs = at('songs.txt'), page = at('moshle.src.html'), out = at('../index.html')] = process.argv.slice(2);
const site = fs.existsSync(at('site.txt')) ? fs.readFileSync(at('site.txt'), 'utf8').trim() : ''; // the public address, used for link previews
const list = fs.readFileSync(songs, 'utf8').trim();
if (/[`\\]|\$\{/.test(list)) throw new Error('songs.txt must not contain backticks, backslashes or ${');
const bad = list.split('\n').filter(l => !/^(nu|punk|emo|core|hc)\|[^|]+\|[^|]+\|\d{4}(\|\d*){0,3}$/.test(l));
if (bad.length) throw new Error('These lines are not in the right form:\n' + bad.join('\n'));
const about = 'Hear one second of the song. Name it in six tries. Nu metal, punk, post-hardcore, metalcore and hardcore.';
const tags = site ? [`<link rel="canonical" href="${site}">`, `<link rel="apple-touch-icon" href="icon.png">`, `<meta name="theme-color" content="#c2131e">`, `<meta property="og:type" content="website">`, `<meta property="og:title" content="Moshle">`, `<meta property="og:description" content="${about}">`, `<meta property="og:url" content="${site}">`, `<meta property="og:image" content="${site}preview.png">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`, `<meta property="og:image:alt" content="The Moshle guitar pedal beside a setlist of guesses">`, `<meta name="twitter:card" content="summary_large_image">`].join('\n') + '\n' : '';
const html = fs.readFileSync(page, 'utf8');
for (const mark of ['/*SONGS*/', '<!--SITE-->']) if (html.split(mark).length !== 2) throw new Error('missing or repeated placeholder ' + mark);
fs.writeFileSync(out, html.replace('/*SONGS*/', () => list).replace('<!--SITE-->', () => tags));
console.log(`${path.basename(out)}: ${list.split('\n').length} songs, ${(fs.statSync(out).size / 1024).toFixed(1)} KB${site ? ', for ' + site : ''}`);
