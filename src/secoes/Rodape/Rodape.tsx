import { LogoCompleto } from '../../componentes/Logo'
import estilos from './Rodape.module.css'

/** Assinatura no fim da página. */
export function Rodape() {
  return (
    <footer className={estilos.rodape}>
      <LogoCompleto />
    </footer>
  )
}
