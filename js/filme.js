// Animação do hero: a conversa no iPhone e o trajeto (mensagem, pasta, análise, moeda, chave).
// Tudo é desenhado por em(t), com t de 0 a 18 segundos.
class Filme {
constructor(el) {
this.hl = el; this.ht = 0; this.calmo = matchMedia('(prefers-reduced-motion:reduce)').matches; this.tocando = !this.calmo;
this.iniciar();
this.botao = el.querySelector('.pau'); this.botao.addEventListener('click', () => { this.tocando = !this.tocando; this.pintaBotao(); }); this.pintaBotao();
el.querySelectorAll('.cp').forEach((b, i) => b.addEventListener('click', () => this.em((this.tocando ? [0, 3.3, 8.5, 11.4] : [2.9, 7.8, 11.3, 13.8])[i])));
}
pintaBotao() { const b = this.botao; b.ariaLabel = this.tocando ? 'Pausar animação' : 'Tocar animação'; b.querySelector('.i-toca').hidden = !this.tocando; b.querySelector('.i-parado').hidden = this.tocando; }
iniciar() {
const el = this.hl; const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];
this.f = { pnl: $('.pnl'), c1: $('.cor1'), c2: $('.cor2'), plt: $('.plt'), esc: $('.esc'), brr: $('.brr'), ars: $('.ars'), area: $('.area'), lista: $('.lista'), ms: $$('.ms'), tk: $$('.tk'), dig: $('.dig'), pts: $$('.dig i'), dgt: $('.dgt'), env: $('.env'),
tf: $$('.tf').map((e) => ({ e, l: [...e.querySelectorAll('.lt')] })), an: $$('.an'), anlz: $('.anlz'), tr: $('.tr'), es3: $$('.es3'), ok3: $$('.ok3'), re: $('.re'), gira: $('.gira'), som: $('.som'), ob: $('.ob'), aba: $('.aba'), chv: $('.chv'), bd: $('.bd'), vr: $('.vr'), fm: $('.fm'), txb: $('.txb'), cr: $('.cr'), bl: $('.bl'), fu2: $('.fu2'), dc: $$('.dc'), fr: $('.fr'), sl: $('.sl'), halo: $('.halo'), pt: $$('.pt'), br: $$('.br'), plc: $('.plc'), pl: $$('.pl'), cnt: $('.cnt'), pr: $$('.pr') };
this.hL = this.f.tr.getTotalLength(); this.mede(); this.em(this.calmo ? 16.2 : 0); el.quadro = (t) => { this.hman = true; this.em(t); };
if (typeof ResizeObserver === 'function') { this.hro = new ResizeObserver(() => { this.mede(); this.em(this.ht); }); this.hro.observe(el); }
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (this.f) { this.mede(); this.em(this.ht); } });
this.hvis = true; if (typeof IntersectionObserver === 'function') { this.hob = new IntersectionObserver((v) => { this.hvis = v[v.length - 1].isIntersecting; }, { threshold: 0.15 }); this.hob.observe(el); }
let a = performance.now(); const anda = (n) => { const d = Math.min(0.05, (n - a) / 1000); a = n; if (this.tocando && this.hvis && !this.hman) this.em((this.ht + d) % 18); this.hraf = requestAnimationFrame(anda); }; this.hraf = requestAnimationFrame(anda);
}
mede() {
const f = this.f, w = f.plt.clientWidth, h = f.plt.clientHeight, s = this.hs = Math.min(w / 440, h / 560), x = (w - 440 * s) / 2, y = (h - 560 * s) / 2;
f.esc.style.transform = `translate(${x}px,${y}px) scale(${s})`;
f.lista.style.transform = 'none'; f.ms[0].style.transform = 'none';
const b = f.esc.getBoundingClientRect(), k = b.width / 440 || 1, m = f.ms[0].getBoundingClientRect(), g = f.dgt.getBoundingClientRect(), p = f.pnl.getBoundingClientRect();
this.ho = { x: (m.left + m.width / 2 - b.left) / k, y: (m.top + m.height / 2 - b.top) / k, w: m.width / k, h: m.height / k, r: 18 / s, ix: (g.left + 40 * s - b.left) / k, iy: (g.top + g.height / 2 - b.top) / k, px: (b.left - p.left) / (k / s), py: (b.top - p.top) / (k / s), R: Math.hypot(f.pnl.clientWidth, f.pnl.clientHeight) };
this.hcorte = Math.max(120, this.hl.getBoundingClientRect().bottom - f.area.getBoundingClientRect().top - 6); this.hH = f.ms.map((e) => e.offsetHeight); this.hT = f.ms.map((e) => e.offsetTop);
}
em(t) {
this.ht = t; const f = this.f, o = this.ho, S = Math.sin, PI = Math.PI;
const P = (a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), io = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, ou = (u) => 1 - Math.pow(1 - u, 4), ba = (u) => 1 + 2.5 * Math.pow(u - 1, 3) + 1.5 * Math.pow(u - 1, 2), li = (u) => u;
const K = (v, ...q) => { for (const [a, b, n, e] of q) { if (t <= a) break; v += (n - v) * (e || io)(P(a, b)); } return v; };
const cor = (a, b, u) => 'rgb(' + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - u) + parseInt(b.substr(i, 2), 16) * u)).join() + ')';
const T = (e, s) => e.setAttribute('transform', s), A = (e, v) => { e.setAttribute('opacity', v.toFixed(3)); e.style.display = v < 0.004 ? 'none' : ''; };
const pos = (x, y, r, s) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(r || 0).toFixed(2)}) scale(${(s === undefined ? 1 : s).toFixed(4)})`;
// forma principal
const q = K(0, [9.35, 10.15, 0.5], [10.35, 11.15, 1]), pt = f.tr.getPointAtLength(this.hL * q), boia = S(t * 1.9) * 3;
let x = K(o.x, [1.3, 2.1, 220], [3.35, 3.95, 220], [8.6, 9.2, 80]), y = K(o.y, [1.3, 2.1, 290, ou], [3.35, 3.95, 350], [8.6, 9.2, 350]);
if (t > 9.2) { x = pt.x; y = pt.y; } if (t > 11.45) { x = K(360, [11.45, 12.1, 220], [14.2, 14.85, 130], [17.2, 17.8, o.ix]); y = K(350, [11.45, 12.1, 326, ba], [14.2, 14.85, 330], [17.2, 17.8, o.iy]); }
const w = K(o.w, [1.3, 2.1, 316, ba], [3.35, 3.95, 236], [8.6, 9.15, 28], [11.5, 12.2, 172, ba], [14.2, 14.85, 116], [17.2, 17.8, 12]), h = K(o.h, [1.3, 2.1, 78, ba], [3.35, 3.95, 168, ba], [8.6, 9.15, 28], [11.5, 12.2, 172, ba], [14.2, 14.85, 116], [17.2, 17.8, 12]), r = K(o.r, [1.3, 2.1, 30], [3.35, 3.95, 18], [8.6, 9, 14], [11.5, 12.1, 86], [14.2, 14.85, 58], [17.2, 17.8, 6]);
const vivo = t > 1.16 && t < 17.82, fl = t > 1.9 && t < 3.3 || t > 12.6 && t < 17.2 ? boia * Math.min(1, P(1.9, 2.3)) : 0;
f.ob.style.display = vivo ? '' : 'none'; T(f.ob, pos(x, y + fl)); const cinza = t < 5 ? 0 : K(0, [8.65, 9.15, 1]);
const R0 = (e, w, h, r) => { e.setAttribute('x', (-w / 2).toFixed(2)); e.setAttribute('y', (-h / 2).toFixed(2)); e.setAttribute('width', Math.max(0.1, w).toFixed(2)); e.setAttribute('height', Math.max(0.1, h).toFixed(2)); e.setAttribute('rx', Math.max(0, Math.min(r, w / 2, h / 2)).toFixed(2)); };
R0(f.fm, w, h, t > 11.5 ? 999 : r); f.fm.setAttribute('fill', cor('#0D2340', '#D79A3C', cinza));
A(f.txb, 1 - P(3.3, 3.5)); T(f.txb, `scale(${(w / 316).toFixed(4)})`);
// resposta
const re = K(0, [2.3, 2.75, 1, ba], [3.25, 3.6, 0]); f.re.style.display = re > 0.01 ? '' : 'none'; T(f.re, pos(K(160, [3.25, 3.6, 220]), K(384, [3.25, 3.6, 350]) + boia * 0.6, 0, re));
// pasta e documentos
const pa = K(0, [3.55, 4, 1, ba], [8.55, 8.75, 0]), fe = io(P(7.95, 8.4)); f.aba.style.display = pa > 0.01 ? '' : 'none'; f.aba.setAttribute('y', (-104 + 40 * (1 - Math.min(1, pa)) + 24 * fe).toFixed(1));
f.fr.style.display = pa > 0.01 ? '' : 'none'; T(f.fr, `translate(${x.toFixed(2)} ${(y + 84).toFixed(2)}) scale(${Math.max(0.01, pa * K(1, [8.5, 8.75, 0.2])).toFixed(3)}) scale(1 ${(0.94 + 0.36 * fe).toFixed(3)}) translate(0 -84)`);
{ const z = K(0, [7.35, 7.8, 1, ba]); T(f.sl, `translate(0 28) scale(${z.toFixed(3)} ${(z / (0.94 + 0.36 * fe)).toFixed(3)})`); }
const td = [4.1, 4.95, 5.8, 6.65], dx = [-52, 34, -14, 58], dr = [-11, 7, -4, 13];
f.dc.forEach((e, i) => { const u = P(td[i], td[i] + 0.8), v = io(u), sx = i === 3 ? 500 : o.x, sy = i === 3 ? 60 : o.y + 130, X = sx + (220 + dx[i] - sx) * v, fim = 296 + i * 5, Y = (1 - v) * (1 - v) * sy + 2 * (1 - v) * v * 120 + v * v * fim + 10 * S(PI * P(td[i] + 0.7, td[i] + 1.05)); A(e, Math.min(1, u * 7) * (1 - P(8.12, 8.34))); T(e, pos(X, Y + 48 * fe, (i === 3 ? 34 : -34) * (1 - v) + dr[i] * v, 0.3 + 0.7 * v)); });
const pv = K(0, [4.5, 4.9, 1, ba], [7.95, 8.2, 0]); f.plc.style.opacity = Math.min(1, pv * 1.5); f.plc.style.transform = `translateY(${((1 - pv) * 24).toFixed(1)}px) scale(${(0.9 + 0.1 * pv).toFixed(3)})`;
f.pl.forEach((e, i) => { const a = td[i] + 0.55, d = ((i ? 1 - ou(P(a, a + 0.35)) : 0) - (i < 3 ? ou(P(td[i + 1] + 0.55, td[i + 1] + 0.9)) : 0)) * 42; e.style.transform = `translateY(${d.toFixed(1)}px)`; }); const nd = td.filter((a) => t > a + 0.65).length; if (this.hn !== nd) { this.hn = nd; f.cnt.textContent = Math.max(1, nd) + '/4'; }
// análise
A(f.anlz, K(0, [8.95, 9.3, 1], [11.45, 11.75, 0])); f.tr.setAttribute('stroke-dasharray', `${(this.hL * q).toFixed(1)} 999`); f.tr.style.opacity = q > 0.003 ? 1 : 0;
[9.3, 10.15, 11.15].forEach((a, i) => { T(f.ok3[i], `scale(${ba(P(a, a + 0.4)).toFixed(3)})`); f.ok3[i].style.display = t > a ? '' : 'none'; T(f.es3[i], `translate(${[80, 220, 360][i]} ${[350, 270, 350][i]}) scale(${ba(P(8.95 + i * 0.12, 9.4 + i * 0.12)).toFixed(3)})`); });
const pu = t * 1.4 % 1; A(f.halo, t > 9.3 && t < 11.5 ? 0.45 * (1 - pu) : 0); T(f.halo, pos(x, y, 0, 0.8 + pu * 1.5));
// moeda com cifrão
const gi = K(0, [11.75, 13.25, PI * 6, ou]), cs = Math.max(0.05, Math.abs(Math.cos(gi))), sg = S(gi) * 15 * P(11.6, 12), moe = P(11.7, 11.95) * (1 - P(14.15, 14.4));
T(f.vr, `scale(${cs.toFixed(4)} 1)`); A(f.cr, moe); T(f.bl, `rotate(24) translate(${K(-190, [13.2, 14, 190]).toFixed(1)} 0)`); const gk = h / 172; f.cr.setAttribute('transform', `scale(${gk.toFixed(4)})`);
A(f.bd, t > 11.6 && t < 14.3 ? 1 : 0); const bw = w * cs + Math.abs(sg); R0(f.bd, bw, h, 99); f.bd.setAttribute('ry', (h / 2).toFixed(1)); f.bd.setAttribute('transform', `translate(${(sg / 2).toFixed(2)} 0)`);
f.an.forEach((e, i) => { const u = P(12 + i * 0.22, 13.5 + i * 0.22), v = ou(u); e.setAttribute('r', (70 + 170 * v).toFixed(1)); A(e, u > 0 ? (1 - u) * 0.6 : 0); });
f.pt.forEach((e, i) => { const z = t - 12.05 - i % 3 * 0.05, a = i / 24 * 2 * PI + S(i * 12.9) * 0.2, d = 150 + 75 * Math.abs(S(i * 7.7)), v = 1 - Math.exp(-3.2 * Math.max(0, z)); A(e, z > 0 && z < 1.8 ? Math.min(1, (1.8 - z) * 1.6) : 0); T(e, pos(220 + Math.cos(a) * d * v, 326 + S(a) * d * v + 24 * z * z, i * 50 + z * 160 * (i % 2 ? 1 : -1), 0.4 + 0.6 * v)); });
const bx = [[96, 218, 13.1], [352, 240, 13.5], [330, 432, 13.3], [318, 262, 15.5], [96, 250, 15.9]]; f.br.forEach((e, i) => { const u = P(bx[i][2], bx[i][2] + 0.9), g = S(PI * u); A(e, g); T(e, pos(bx[i][0], bx[i][1], u * 60, g * (i % 2 ? 0.8 : 1.15))); });
// chave
const ch = K(0, [14.5, 15.05, 1, ba], [17.15, 17.45, 0]); f.chv.style.display = ch > 0.01 ? '' : 'none'; T(f.chv, `scale(${Math.max(0.01, ch).toFixed(3)} 1)`); f.fu2.setAttribute('r', (K(0, [14.6, 15, 27, ba], [17.15, 17.4, 0]) || 0).toFixed(1));
const th = K(0, [14.4, 15.1, -18, ba], [15.9, 16.25, 10], [16.25, 16.7, -12, ba], [17.1, 17.4, 0]); T(f.gira, `rotate(${th.toFixed(2)} 220 330)`);
A(f.som, K(0, [2, 2.3, 0], [3.7, 4, 0.14], [8.5, 8.7, 0], [12.1, 12.5, 0.4], [14.1, 14.4, 0], [14.8, 15.2, 0.14], [17, 17.2, 0])); T(f.som, `translate(220 ${t > 14.4 ? 428 : 446})`);
// títulos
[[0.5, 3.15], [3.7, 7.95], [8.95, 11.4], [12.05, 14.1], [14.55, 17.2]].forEach(([a, b], i) => { const z = f.tf[i], on = t > a - 0.05 && t < b + 0.45; z.e.style.visibility = on ? 'visible' : 'hidden'; if (on) z.l.forEach((e, j) => { const u = ou(P(a + j * 0.022, a + j * 0.022 + 0.6)), s = P(b + j * 0.006, b + j * 0.006 + 0.28); e.style.transform = `translateY(${((1 - u) * 110 - s * s * 115).toFixed(1)}%) rotate(${((1 - u) * 9).toFixed(1)}deg)`; const bl = (1 - u) * 5 + s * 3; e.style.filter = bl > 0.1 ? `blur(${bl.toFixed(1)}px)` : 'none'; }); z.e.style.color = i === 2 || i === 3 ? '#fff' : '#0D2340'; z.e.lastElementChild.style.color = ['#8F5A08', '#7D4E06', '#F0CF94', '#F0CF94', '#6E4300'][i]; });
// fundo
const cx = [[0, '#DCE7F3', 0], [3.35, '#F8E5BF'], [8.6, '#0D2340'], [14.2, '#BFD3E8'], [17.25, '#DCE7F3']]; let n = 0; cx.forEach((c, i) => { if (t >= c[0]) n = i; }); const u = n ? P(cx[n][0], cx[n][0] + 0.75) : 1; f.c1.style.background = cx[u >= 1 ? n : n - 1][1]; f.c2.style.background = cx[n][1]; f.c2.style.clipPath = `circle(${(io(u) * o.R).toFixed(0)}px at ${(o.px + x * this.hs).toFixed(0)}px ${(o.py + y * this.hs).toFixed(0)}px)`;
f.ars.style.opacity = K(0.26, [8.7, 9.2, 0.05], [14.3, 14.8, 0.2]); f.brr.style.color = t > 8.95 && t < 14.5 ? '#fff' : '#0D2340'; const bs = [0, 3.35, 8.6, 11.45, 18]; f.pr.forEach((e, i) => { e.style.transform = `scaleX(${P(bs[i], bs[i + 1]).toFixed(4)})`; e.parentNode.parentNode.style.opacity = t >= bs[i] && t < bs[i + 1] ? 1 : 0.62; });
// conversa no iPhone
const tm = [1.15, 2.4, 3.1, 8.2, 9.5, 12.2, 15.2], gap = 8; let base = 12; const pm = tm.map((a) => P(a, a + 0.42)); f.ms.forEach((e, i) => { const p = pm[i], b = ba(p); e.style.opacity = Math.min(1, p * 4).toFixed(2); e.style.transform = `translateY(${((1 - ou(p)) * 14).toFixed(1)}px) scale(${(0.7 + 0.3 * b).toFixed(3)})`; base += ou(p) * (this.hH[i] + gap); });
let dg = 0, di = 0; [1, 3, 4, 5].forEach((i) => { if (t > tm[i] - 0.95 && t < tm[i]) { dg = Math.min(1, (t - tm[i] + 0.95) * 6); di = i; } }); f.dig.style.opacity = dg; if (dg) { f.dig.style.transform = `translateY(${this.hT[di]}px) scale(${(0.8 + 0.2 * dg).toFixed(2)})`; base += dg * 40; f.pts.forEach((e, i) => { e.style.transform = `translateY(${(-3.5 * Math.max(0, S(t * 9 - i * 0.9))).toFixed(1)}px)`; }); }
const vist = Math.min(f.area.clientHeight, this.hcorte || 9999); f.lista.style.transform = `translateY(${Math.min(0, vist - 8 - base).toFixed(1)}px)`; f.lista.style.opacity = 1 - P(17.3, 17.75);
f.tk.forEach((e, i) => { const p = P(td[i] + 0.1, td[i] + 0.45); e.style.opacity = Math.min(1, p * 3); e.style.transform = `scale(${ba(p).toFixed(3)})`; });
const tx = 'Oi! Quero comprar um apê.', nl = t < 1.12 ? Math.floor(tx.length * P(0.12, 0.98)) : 0; if (this.hnl !== nl) { this.hnl = nl; f.dgt.textContent = nl ? tx.slice(0, nl) : 'Mensagem'; f.dgt.style.color = nl ? '#0D2340' : '#5B6C82'; } f.env.style.transform = `scale(${(1 - 0.2 * S(PI * P(1, 1.22))).toFixed(3)})`; f.env.style.opacity = nl || t < 1.3 && t > 0.3 ? 1 : 0.45;
}
}
