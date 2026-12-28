import { CONTACT, FOOTBALL, PLACINGS } from './data.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let reduce = motion.matches;
const wide = matchMedia('(min-width:900px)'), draft = /^(localhost|127\.0\.0\.1)$|\.ts\.net$/.test(location.hostname), sleep = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));

/* Content */
$('#places').innerHTML = PLACINGS.filter(p => p.place || draft).map((p, i) => `<li style="--i:${i}" class="${p.place ? '' : 'todo'}"><strong>${p.place || '?'}</strong><div><b>${p.what}</b><p>${p.more} ${p.place ? `<a href="${p.src[1]}">${p.src[0]}</a>` : 'Tell me your placement. Only you see this line.'}</p></div></li>`).join('');
$('#shots').innerHTML = FOOTBALL.length ? FOOTBALL.map(p => `<img src="assets/football/${p.file}" alt="${p.alt}" loading="lazy">`).join('') : draft ? '<p>Your football photos go here. Only you see this box.</p>' : '';
if (CONTACT) Object.assign($('#mail'), { href: 'mailto:' + CONTACT, textContent: 'Email me', hidden: false });
const clock = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }), tick = () => { $('#time').textContent = `It’s ${clock.format(new Date())} in North Carolina. I’m working on`; }; tick(); setInterval(tick, 5000);
const A = [['Revenue', 100, 112, 125.4, 140.5], ['Cost of goods', 40, 44.8, 50.2, 56.2], ['Gross profit', 60, 67.2, 75.2, 84.3], ['Operating costs', 30, 32, 34, 36], ['EBITDA', 30, 35.2, 41.2, 48.3]], B = { '0-3': 138, '0-4': 154.6, '1-3': 55.2, '1-4': 61.8, '2-3': 82.8, '2-4': 92.8, '4-3': 48.8, '4-4': 56.8 };
$('#model').innerHTML = `<thead><tr><th>$ millions</th>${[2025, 2026, 2027, 2028].map(y => `<th>${y}</th>`).join('')}</tr></thead><tbody>${A.map((r, i) => `<tr><th>${r[0]}</th>${r.slice(1).map((v, j) => { const k = `${i}-${j + 1}`; return `<td data-k="${k}" data-v="${v}" class="${k === '0-3' ? 'bad' : B[k] ? 'moved' : ''}" style="--d:${k === '0-3' ? 0 : .35 + i * .13 + (j - 2) * .12}s">${v.toFixed(1)}</td>`; }).join('')}</tr>`).join('')}</tbody>`;
$('#chain').innerHTML = [[2019, 'Okafor', '17690 / 880'], [2011, 'Castellane', '14310 / 640'], [2004, 'Lindqvist', '10988 / 12'], [1997, 'Teague', '7520 / 102'], [1986, 'Hollins', '3712 / 220']].map(([y, n, b], i) => `<li style="--i:${i}"><span>${y}</span><b>${n}</b><span>Book ${b}</span></li>`).join('');
$('#hits').innerHTML = [['Owner’s policy', '2006, page 3'], ['Deed of trust', '2011, page 1'], ['Plat', '1998, sheet 2']].map(([a, b], i) => `<li style="--i:${i}">${a}<span>${b}</span></li>`).join('');
$('.words').innerHTML = $('.words').textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');

/* Product screens play while they are on screen */
const scenes = {
  async provenance(el, live) { while (live()) { await sleep(1300); if (!live()) return; el.classList.add('hit'); const t0 = performance.now(), cells = $$('td[data-k]', el).filter(c => B[c.dataset.k]); await new Promise(r => (function f(n) { if (!live()) return r(); const g = reduce ? 1 : clamp((n - t0 - 200) / 1100), e = 1 - (1 - g) ** 3; cells.forEach(c => { const a = +c.dataset.v; c.textContent = (a + (B[c.dataset.k] - a) * e).toFixed(1); }); g < 1 ? requestAnimationFrame(f) : r(); })(t0)); if (reduce) return; await sleep(4200); if (!live()) return; el.classList.remove('hit'); cells.forEach(c => c.textContent = (+c.dataset.v).toFixed(1)); } },
  async datalien(el, live) { const q = '184 Willow Bend Lane', t = $('#typed'); while (live()) { t.textContent = ''; el.classList.remove('got'); await sleep(900); for (const c of q) { if (!live()) return; t.textContent += c; await sleep(48 + Math.random() * 50); } await sleep(250); if (!live()) return; el.classList.add('got'); if (reduce) return; await sleep(5600); } },
};
function play(el) {
  const scene = scenes[el.id];
  if (!scene || !el._on || el._running) return;
  if (reduce) {
    if (el.id === 'provenance') {
      el.classList.add('hit');
      $$('td[data-k]', el).forEach(c => { if (B[c.dataset.k]) c.textContent = B[c.dataset.k].toFixed(1); });
    } else {
      $('#typed').textContent = '184 Willow Bend Lane';
      el.classList.add('got');
    }
    return;
  }
  const run = el._running = {};
  scene(el, () => el._running === run).finally(() => {
    if (el._running === run) el._running = null;
  });
}
const io = new IntersectionObserver(entries => entries.forEach(({target: el, isIntersecting: on}) => {
  el._on = on;
  if (!on) { el._running = null; return; }
  el.classList.add('on');
  play(el);
}), { threshold: .3 });
$$('.job,.awards').forEach(j => io.observe(j));
motion.addEventListener('change', () => {
  reduce = motion.matches;
  sheet.style.removeProperty('--k');
  words.forEach(w => w.style.removeProperty('--l'));
  $$('.job').forEach(el => { el._running = null; play(el); });
});

/* Moving light */
const FS = `precision highp float;uniform vec2 r,m;uniform float t,n;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy*2.-r)/r.y;p+=(m-.5)*.35;float a=t*.11;vec2 q=p*.62;
for(float i=1.;i<5.;i++){q.x+=.62/i*sin(i*1.35*q.y+a*2.1+i*1.7);q.y+=.5/i*cos(i*1.15*q.x-a*1.6+i*.9);}
float f=.5+.5*sin(q.x*1.7+q.y*1.1),e=pow(1.-abs(sin(q.x*1.25-q.y*.8+a)),5.),s=smoothstep(.15,.95,f);
vec3 day=mix(vec3(.03,.13,.46),vec3(.09,.36,.93),s);day=mix(day,vec3(.52,.79,1.),smoothstep(.62,1.,f)*.85);day+=vec3(1.,.8,.62)*e*.42*smoothstep(.1,.9,u.y);day*=mix(.74,1.06,u.y);
vec3 nt=mix(vec3(.01,.02,.07),vec3(.05,.12,.42),s*.8);nt+=vec3(.36,.52,1.)*e*.75*smoothstep(.2,1.,u.y)+vec3(1.,.42,.3)*pow(e,3.)*.55*u.y;
gl_FragColor=vec4(mix(day,nt,n)+(h(gl_FragCoord.xy+t)-.5)*.028,1.);}`;
const mouse = [.5, .5], aim = [.5, .5]; addEventListener('pointermove', e => { aim[0] = e.clientX / innerWidth; aim[1] = 1 - e.clientY / innerHeight; }, { passive: true });
const lights = $$('.light').map(c => {
  const g = c.getContext('webgl', { antialias: false, alpha: false }); if (!g) { c.remove(); return null; } const p = g.createProgram();
  for (const [k, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [g.FRAGMENT_SHADER, FS]]) { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.warn(g.getShaderInfoLog(o)); g.attachShader(p, o); }
  g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0);
  const u = k => g.getUniformLocation(p, k), U = [u('r'), u('m'), u('t'), u('n')]; let done = false;
  return t => { const b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || (reduce && done)) return; const k = Math.min(1, devicePixelRatio * .6), w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); } g.uniform2f(U[0], w, h); g.uniform2f(U[1], ...mouse); g.uniform1f(U[2], t + 14); g.uniform1f(U[3], +(c.dataset.look === 'night')); g.drawArrays(g.TRIANGLES, 0, 3); done = true; };
}).filter(Boolean);

/* Scroll */
const ces = $('.ces'), words = $$('.words span'), sheet = $('.sheet');
(function frame(now) {
  const vh = innerHeight; mouse[0] += (aim[0] - mouse[0]) * .04; mouse[1] += (aim[1] - mouse[1]) * .04; if (!document.hidden) lights.forEach(f => f(now / 1000));
  if (!reduce) {
    sheet.style.setProperty('--k', clamp(scrollY / (vh * .6)));
    const c = ces.getBoundingClientRect(), v = clamp((vh * .35 - c.top) / (c.height - vh * .75)) * (words.length + 1); words.forEach((w, i) => w.style.setProperty('--l', clamp(v - i)));
  }
  requestAnimationFrame(frame);
})(performance.now());
