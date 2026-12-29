import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(root, 'web', name), 'utf8');
const wrap = js => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>';
let app = read('app.js');
let index = read('index.html');
// A distributed app starts with a blank athlete profile, not another athlete's data.
app = app.replace(/profile:\{name:.*?\},campaign:/, "profile:{name:'',school:'',position:'',height:'',hometown:'',year:'',gpa:'',film:'',phone:'',email:'',stats:'',achievements:'',notes:''},campaign:");
if (app.includes('Audel Mobasher')) throw new Error('Personal profile was not removed');
app = app.replaceAll('localStorage.', 'window.ProspectStorage.');
app = app.replace('Make your next move.', "Make your next move'+(state.profile.name?', '+esc(state.profile.name.split(' ')[0]):'')+'.");
app = app.replace('function renderNav(){', "function renderNav(){const name=state.profile.name.trim();$('.user b').textContent=name||'My profile';$('.user small').textContent=(state.profile.position?state.profile.position+' · ':'')+'NCAA DIII soccer';$('.avatar').textContent=name?name.split(/\\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase():'P';");
app = app.replaceAll('!state.profile.year.trim()', "!['name','school','position','height','year'].every(k=>String(state.profile[k]||'').trim())");
app = app.replace('Enter your recruiting term in Player profile first.', 'Complete your name, school, position, height and recruiting term in Player profile first.').replace('Enter your intended recruiting term first.', 'Complete your name, school, position, height and recruiting term first.');
app = app.replace(/^function download\(.*$/m, "function download(name,content,type='text/csv'){window.ProspectBridge({type:'download',name,content,mime:type})}");
index = index.replace('<div class="avatar">AM</div>', '<div class="avatar">P</div>').replace('<b>Audel Mobasher</b><small>Center back · NCAA DIII</small>', '<b>My profile</b><small>NCAA DIII soccer</small>');
// Safari/WebKit versions without structuredClone can still clone this JSON-only state.
const bridge = `
(() => {
  let saved = /*PROSPECT_INITIAL_STATE*/null;
  window.ProspectBridge = payload => window.ReactNativeWebView?.postMessage(JSON.stringify(payload));
  window.ProspectStorage = {
    getItem: () => saved,
    setItem: (key, value) => {
      saved = value;
      window.ProspectBridge({type:'persist',value});
    }
  };
  if (!window.structuredClone) window.structuredClone = x => JSON.parse(JSON.stringify(x));
  window.open = url => {
    window.ProspectBridge({type:'external',url:String(url)});
    return null;
  };
  document.addEventListener('click', event => {
    const a = event.target.closest?.('a[href]');
    if (a && /^https?:/i.test(a.href)) {
      event.preventDefault();
      window.ProspectBridge({type:'external',url:a.href});
    }
  }, true);
})();
`;
let html = index.replace('<link rel="stylesheet" href="style.css">', () => '<style>'+read('style.css')+'</style>');
html = html.replace('<script src="data.js"></script>', () => wrap(bridge)+wrap(read('data.js')));
html = html.replace('<script src="app.js"></script>', () => wrap(app));
if (!html.includes('/*PROSPECT_INITIAL_STATE*/null')) throw Error('Missing state bridge');
if (/Audel Mobasher|San Diego, California|Encinitas Express|Pacific Ridge/.test(html)) throw Error('Private profile remains');
fs.writeFileSync(path.join(root,'app-src','web-content.js'), 'export default '+JSON.stringify(html)+';\n');
// Parse each generated script independently before shipping the bundle.
for (const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(match[1]);
console.log('Prospect web bundle generated and scripts parsed.');
