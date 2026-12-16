import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './estilos/temas.css'
import './estilos/global.css'

const raiz = document.getElementById('raiz')
if (!raiz) throw new Error('Faltou o elemento #raiz no index.html')

const pagina = (
  <StrictMode>
    <App />
  </StrictMode>
)

// No site publicado a página já vem pronta no HTML; no desenvolvimento ela é montada aqui.
if (raiz.firstElementChild) hydrateRoot(raiz, pagina)
else createRoot(raiz).render(pagina)
