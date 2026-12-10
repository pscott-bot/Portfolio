import { initials } from '../experience'

export interface Logo {
  src: string
  /** For logos drawn in white: shown on a dark tile. */
  dark?: boolean
}

const SIZES = {
  sm: 'size-14 p-2 text-[18px]',
  lg: 'size-32 p-4 text-[30px]',
}

/**
 * An organisation's logo on a square tile, or its initials where there's no logo. Decorative:
 * the name is always in the text beside it. `className` sets position and display (use flex,
 * so initials centre), and `print:hidden` where it should stay out of the CV PDF.
 */
export function LogoTile({
  logo,
  name,
  size = 'sm',
  className = '',
}: {
  logo?: Logo
  name: string
  size?: keyof typeof SIZES
  className?: string
}) {
  if (logo) {
    return (
      <img
        src={logo.src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`${SIZES[size]} border border-rule object-contain ${logo.dark ? 'bg-paper' : 'bg-white'} ${className}`}
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={`${SIZES[size]} items-center justify-center bg-accent-soft font-display text-accent ${className}`}
    >
      {initials(name)}
    </div>
  )
}
