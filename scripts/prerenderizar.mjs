// Coloca a página já pronta dentro do dist/index.html, para abrir rápido e o Google ler sem JavaScript.
import { readFile, writeFile } from 'node:fs/promises'
import { renderizar } from '../.ssr/servidor.js'

const arquivo = new URL('../dist/index.html', import.meta.url)
const html = await readFile(arquivo, 'utf8')
const marca = '<!--pagina-->'
if (!html.includes(marca)) throw new Error(`Não achei ${marca} no index.html`)

await writeFile(arquivo, html.replace(marca, () => renderizar()))
console.log('Página pré-renderizada em dist/index.html')
