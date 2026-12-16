import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'

/** Usado só na hora do build, por scripts/prerenderizar.mjs. */
export function renderizar() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
