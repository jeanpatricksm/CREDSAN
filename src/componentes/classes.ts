/** Junta classes, ignorando as vazias: classes('a', ativo && 'b') */
export function classes(...nomes: (string | false | undefined)[]) {
  return nomes.filter(Boolean).join(' ')
}
