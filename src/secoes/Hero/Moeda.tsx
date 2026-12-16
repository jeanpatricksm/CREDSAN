import { ALTURA_CIFRAO, cifraoLiso } from '../../componentes/cifrao'
import { cores } from '../../estilos/cores'

/** Moeda pequena com cifrão, usada na mensagem "Contrato assinado". */
export function Moeda() {
  return (
    <svg viewBox="-50 -50 100 100" width="36" height="36" aria-hidden="true">
      <circle r="48" fill={cores.ouro} />
      <circle r="38" fill="none" stroke={cores.ouroClaro} strokeWidth="4" />
      <path d={cifraoLiso} transform={`scale(${62 / ALTURA_CIFRAO})`} fill={cores.creme} />
    </svg>
  )
}
