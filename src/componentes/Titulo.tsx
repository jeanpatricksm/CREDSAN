import type { ReactNode } from 'react'
import { classes } from './classes'
import estilos from './Titulo.module.css'

type Props = { children: ReactNode; destaque: string; className?: string }

/** Título de seção: começo em azul-marinho, destaque em itálico dourado. */
export function Titulo({ children, destaque, className }: Props) {
  return (
    <h2 className={classes(estilos.titulo, className)}>
      {children} <em>{destaque}</em>
    </h2>
  )
}
