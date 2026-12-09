import type { Milestone } from '../experience'

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  )
}

function CapIcon() {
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
    // A hexagon, like the banner's hive. Education is an outline: a surface hexagon inset in an accent one.
    <span aria-hidden="true" className={`hex absolute grid size-9 place-items-center bg-accent ${className}`}>
      <span className={`hex grid size-full place-items-center ${isWork ? 'text-paper' : 'm-[2px] size-[calc(100%-4px)]! bg-surface text-accent'}`}>
        {isWork ? <BriefcaseIcon /> : <CapIcon />}
      </span>
    </span>
  )
}
