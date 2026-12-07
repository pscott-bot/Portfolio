import type { Milestone } from '../experience'

export function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  )
}

export function CapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
  )
}

export function TimelineNode({ kind, className = '' }: { kind: Milestone['kind']; className?: string }) {
  const isWork = kind === 'work'
  return (
    <span
      aria-hidden="true"
      className={`absolute grid size-9 place-items-center rounded-full ring-4 ring-paper ${
        isWork ? 'bg-accent text-white' : 'border-2 border-accent bg-surface text-accent'
      } ${className}`}
    >
      {isWork ? <BriefcaseIcon /> : <CapIcon />}
    </span>
  )
}
