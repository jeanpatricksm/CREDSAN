import { cores } from '../../estilos/cores'

/** Moeda pequena com cifrão, usada na mensagem "Contrato assinado". */
export function Moeda() {
  return (
    <svg viewBox="-50 -50 100 100" width="36" height="36" aria-hidden="true">
      <circle r="48" fill={cores.ouro} />
      <circle r="38" fill="none" stroke={cores.ouroClaro} strokeWidth="4" />
      <path d="M15-13C12-22-15-23-15-9-15 4 15-5 15 9 15 23-13 22-16 12M0-29v58" fill="none" stroke={cores.creme} strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  )
}
