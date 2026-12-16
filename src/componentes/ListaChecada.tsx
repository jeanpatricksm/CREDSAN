import { Check } from './Check'
import estilos from './ListaChecada.module.css'

export function ListaChecada({ itens }: { itens: string[] }) {
  return (
    <ul className={estilos.lista}>
      {itens.map((item) => (
        <li key={item}>
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
