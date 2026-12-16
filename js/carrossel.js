// Carrossel em leque do "Para quem é este atendimento".
class Leque {
constructor(el) {
this.lel = el; this.calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; this.auto = !this.calmo; this.q = 0; this.pos = this.alvo = this.vel = 0;
this.lf = ["#DCE7F3", "#F2D9A6", "#BFD3E8", "#F8E9CB", "#0D2340", "#E6B867"];
this.lz = [
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Quero%20comprar%20minha%20primeira%20casa.",
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Quero%20construir%20no%20meu%20terreno.",
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Preciso%20de%20ajuda%20com%20cart%C3%B3rio%20e%20documentos.",
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Quero%20saber%20sobre%20cons%C3%B3rcio.",
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Quero%20saber%20sobre%20seguros.",
"https://wa.me/5541996942025?text=Ol%C3%A1%21%20Vim%20pelo%20site.%20Quero%20saber%20sobre%20conta%2C%20cart%C3%A3o%20ou%20consignado."
];
this.nomes = [...el.querySelectorAll('.nome')]; this.textos = [...el.querySelectorAll('.rp')]; this.link = el.querySelector('.bp'); this.botao = el.querySelector('.pz');
this.iniciar();
el.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => { this.sozinho(false); this.vaiLeque(this.alvo + +b.dataset.ir); }));
this.botao.addEventListener('click', () => this.sozinho(!this.auto)); this.sozinho(this.auto);
}
sozinho(v) { this.auto = v; this.botao.ariaLabel = v ? 'Pausar' : 'Passar sozinho'; this.botao.querySelector('.i-toca').hidden = !v; this.botao.querySelector('.i-parado').hidden = v; }
troca(q) {
const antes = this.q; this.q = q; this.lel.className = 'lq l' + q; this.link.href = this.lz[q];
this.nomes.forEach((e, i) => { e.className = 'nome ' + (i === q ? 'no' : i === antes ? 'es sai' : 'es'); });
this.textos.forEach((e, i) => { e.className = i === q ? 'rp on' : 'rp'; });
}
iniciar() {
const el = this.lel;
this.cartas = [...el.querySelectorAll('.carta')]; const palco = el.querySelector('.palco');
this.desenha();
if (typeof ResizeObserver === 'function') { this.ro = new ResizeObserver(() => this.desenha()); this.ro.observe(palco); }
let g = null;
palco.addEventListener('pointerdown', (e) => { g = { x: e.clientX, p: this.pos, t: performance.now(), ux: e.clientX, v: 0, i: e.target.closest('.carta')?.dataset.i }; this.sozinho(false); try { palco.setPointerCapture(e.pointerId); } catch {} });
palco.addEventListener('pointermove', (e) => { if (!g) return; const w = this.cartas[0].offsetWidth * 0.9, n = performance.now(); g.v = (g.ux - e.clientX) / w / Math.max(8, n - g.t); g.ux = e.clientX; g.t = n; if (Math.abs(e.clientX - g.x) > 5) { this.pega = true; this.pos = this.alvo = g.p + (g.x - e.clientX) / w; this.vel = 0; this.desenha(); this.marca(); } });
const solta = (e) => { if (!g) return; const d = Math.abs(e.clientX - g.x); this.pega = false; if (d > 5) { const a = Math.round(this.pos + Math.max(-1.2, Math.min(1.2, g.v * 150))); this.vaiLeque(a); } else if (g.i !== undefined) { const k = ((+g.i - this.alvo + 3) % 6 + 6) % 6 - 3; this.vaiLeque(this.alvo + k); } g = null; };
palco.addEventListener('pointerup', solta); palco.addEventListener('pointercancel', solta);
el.addEventListener('pointerenter', () => { this.sobre = true; }); el.addEventListener('pointerleave', () => { this.sobre = false; });
if (typeof IntersectionObserver === 'function') { this.ob = new IntersectionObserver((v) => { this.vis = v[v.length - 1].isIntersecting; }, { threshold: 0.4 }); this.ob.observe(el); } else this.vis = true;
this.rel = setInterval(() => { if (this.auto && this.vis && !this.sobre && !this.pega) this.vaiLeque(this.alvo + 1); }, 4200);
}
desenha() {
const W = this.cartas[0].offsetWidth, R = W * 5.6;
this.cartas.forEach((c, i) => { const d = ((i - this.pos + 3) % 6 + 6) % 6 - 3, a = Math.abs(d), e = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(a, 1)), x = W * (0.86 * d + 0.11 * e * Math.sign(d)), s = c.style;
s.transform = `translate(${x.toFixed(2)}px,${(x * x / (2 * R)).toFixed(2)}px) rotate(${(x / R).toFixed(4)}rad) scale(${(1 - 0.24 * e).toFixed(4)})`; s.zIndex = String(10 - Math.round(a * 2)); s.opacity = String(Math.max(0, Math.min(1, (2.95 - a) / 0.45))); s.setProperty('--c', (1 - e).toFixed(3)); });
}
marca() { const q = ((Math.round(this.pega ? this.pos : this.alvo) % 6) + 6) % 6; if (q === this.q) return; this.pinta(q); this.troca(q); }
pinta(q) {
const b = this.lel.querySelector('.fu'), w = this.lel.querySelector('.fa');
if (this.cor !== undefined) b.style.background = this.lf[this.cor]; this.cor = q;
if (this.calmo || !w.animate) { b.style.background = this.lf[q]; return; }
if (this.ani) this.ani.cancel(); w.style.background = this.lf[q];
const ani = this.ani = w.animate([{ clipPath: 'circle(0% at 50% 42%)' }, { clipPath: 'circle(120% at 50% 42%)' }], { duration: 1000, easing: 'cubic-bezier(.5,0,.2,1)' });
ani.onfinish = () => { b.style.background = this.lf[q]; };
}
vaiLeque(n) { this.alvo = n; this.marca(); if (this.calmo) { this.pos = n; this.desenha(); return; } cancelAnimationFrame(this.raf); let t = performance.now(); const passo = (h) => { const dt = Math.min(0.032, (h - t) / 1000); t = h; this.vel += ((this.alvo - this.pos) * 62 - this.vel * 13.5) * dt; this.pos += this.vel * dt; if (Math.abs(this.alvo - this.pos) < 0.0008 && Math.abs(this.vel) < 0.004) { this.pos = this.alvo; this.vel = 0; this.desenha(); return; } this.desenha(); this.raf = requestAnimationFrame(passo); }; this.raf = requestAnimationFrame(passo); }
}
