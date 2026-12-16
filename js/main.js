// liga as peças da página
new Filme(document.querySelector('.cena'));
new Leque(document.querySelector('.lq'));

// serviços: abas
const abas = [...document.querySelectorAll('.aba')], paineis = [...document.querySelectorAll('.painel')];
abas.forEach((b, i) => b.addEventListener('click', () => { abas.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); paineis.forEach((p, k) => { p.hidden = k !== i; }); }));

// navbar encolhe depois de rolar
const rola = () => document.documentElement.classList.toggle('rolou', scrollY > 40);
addEventListener('scroll', rola, { passive: true }); rola();
