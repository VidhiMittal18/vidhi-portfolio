(() => {
document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement, stack = document.getElementById('stack'), h1 = document.getElementById('name');

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

// 3D object: stacked sheets = layers of a spiking network; a signal pulses down through them
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
['Input', 'Layer 1', 'Layer 2', 'Output'].forEach((name, i) => {
  const s = document.createElement('div'); s.className = 'sheet'; s.style.setProperty('--i', i);
  for (let j = 0; j < [6, 5, 5, 3][i]; j++) {
    const d = document.createElement('i'); d.style.left = 12 + rnd() * 72 + '%'; d.style.top = 12 + rnd() * 72 + '%';
    d.style.animationDelay = (i * .55 + j * .12) + 's'; s.appendChild(d);
  }
  const l = document.createElement('b'); l.textContent = name; s.appendChild(l); stack.appendChild(s);
});

// 3D lettering: extrusion direction follows the cursor
const mix = t => `rgb(${Math.round(232 - 110 * t)},${Math.round(66 - 35 * t)},${Math.round(30 - 20 * t)})`;
function extrude(dx, dy) {
  const k = parseFloat(getComputedStyle(h1).fontSize) / 130, n = 16, out = [];
  for (let i = 1; i <= n; i++) out.push(`${(dx * i * k).toFixed(1)}px ${(dy * i * k).toFixed(1)}px 0 ${mix(i / n)}`);
  h1.style.textShadow = out.join(',');
}
extrude(.9, .9);

let mx = 0, my = 0, sp = 0;
const spread = () => { const m = root.scrollHeight - innerHeight; sp = Math.min(scrollY / Math.max(m, 1) * 260, 70); stack.style.setProperty('--sp', sp); };
addEventListener('scroll', spread, { passive: true }); spread();
if (reduce) return;
addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
  stack.style.setProperty('--rx', mx * 24 + 'deg'); stack.style.setProperty('--ry', -my * 12 + 'deg');
  extrude(.9 - mx * 1.5, .9 - my * 1.5);
});
let last = performance.now();
(function tick(t) { stack.style.setProperty('--spin', Math.sin(t / 2800) * 20 + 'deg'); requestAnimationFrame(tick); })(last);
})();