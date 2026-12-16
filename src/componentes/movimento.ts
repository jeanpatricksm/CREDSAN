/** A pessoa pediu menos movimento nas configurações do aparelho? */
export function prefereMenosMovimento() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}
