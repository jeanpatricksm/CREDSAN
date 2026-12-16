# Credsan

Página de apresentação da Credsan, correspondente CAIXA e despachante imobiliário em Curitiba, Piçarras e Itumbiara.

Página no ar: https://jeanpatricksm.github.io/CREDSAN/

Feita com React, TypeScript e Vite.

## Como rodar

Precisa do [Node](https://nodejs.org) 24 ou mais novo.

```bash
npm install       # só na primeira vez
npm run dev       # abre a página e atualiza a cada alteração
npm run build     # confere os tipos e gera a versão final em dist/
npm run preview   # abre a versão final
```

Todo push na `main` publica a página sozinho, pelo GitHub Actions.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `src/dados/` | Textos, telefones, serviços e dúvidas. Para mudar conteúdo, é só aqui |
| `src/secoes/` | Cada parte da página, com o estilo ao lado |
| `src/secoes/Hero/animacao/` | Animação do iPhone e do trajeto. Tempos e frases ficam em `roteiro.ts` |
| `src/componentes/` | Peças repetidas: botão, título, logo, ícones |
| `src/desenhos/` | Ilustrações dos serviços e do carrossel |
| `src/estilos/` | Cores (`temas.css`) e estilo geral |
| `public/img/` | Ícone da aba e imagem que aparece ao compartilhar o link |

## Commits

Seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `ci:`.

## Quando a cor for escolhida

A página tem três roxos para comparar, no seletor embaixo. Dá para mandar o link já na cor: `?cor=35155A`, `?cor=800080` ou `?cor=993399`.

1. Em `src/estilos/temas.css`, deixar só as cores do escolhido, dentro do `:root`.
2. Apagar `src/componentes/SeletorDeCor.*`, `src/dados/temas.ts`, o uso deles em `src/App.tsx` e o `<script>` provisório do `index.html`.

## Quando o nome novo for escolhido

1. Trocar o nome em `src/dados/empresa.ts`. Ele muda no título, na navbar e na conversa do iPhone.
2. Trocar o logo em `src/componentes/Logo.tsx` e os arquivos em `public/img/`.
3. Apagar a linha `noindex` do `index.html`, que hoje impede a página de aparecer no Google.
