/**
 * A visible gap in the content, for the brief's TODOs. Shown on localhost (`npm run dev`)
 * only: a production build drops it, so no TODO reaches the published site.
 */
export function Todo({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  if (!import.meta.env.DEV) return null
  return (
    <p
      className={`rounded-md border border-dashed border-[#b45309] bg-[#fffbeb] px-3 py-2 text-sm text-[#78350f] ${className}`}
    >
      <span className="font-semibold">TODO</span> {children}
    </p>
  )
}
