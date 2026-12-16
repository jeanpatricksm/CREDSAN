import { SeletorDeCor } from './componentes/SeletorDeCor'
import { Carrossel } from './secoes/Carrossel/Carrossel'
import { Depoimento } from './secoes/Depoimento/Depoimento'
import { Duvidas } from './secoes/Duvidas/Duvidas'
import { Hero } from './secoes/Hero/Hero'
import { Mudancas } from './secoes/Mudancas/Mudancas'
import { Navbar } from './secoes/Navbar/Navbar'
import { Passos } from './secoes/Passos/Passos'
import { Servicos } from './secoes/Servicos/Servicos'
import { Unidades } from './secoes/Unidades/Unidades'

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Carrossel />
        <Passos />
        <Servicos />
        <Mudancas />
        <Depoimento />
        <Duvidas />
        <Unidades />
      </main>
      <SeletorDeCor />
    </>
  )
}
