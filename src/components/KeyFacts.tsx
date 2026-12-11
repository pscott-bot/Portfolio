/** One key fact: "Team: 3", or a list such as Activities. */
export type KeyFact = { label: string; value: string; items: string[] }

/**
 * Reads a case study's Key facts list, as written in Notion:
 *
 *   - **Position**: Product designer      (bold, colon inside or out, or plain "Team: 2")
 *   - **Activities**
 *       - Product design,
 *       - User Research,
 *
 * Returns the facts and the number of lines they took up, or null when the lines don't start
 * with a list. Wording is kept; only trailing list punctuation (", ." ) is dropped.
 */
export function readKeyFacts(lines: string[]): { facts: KeyFact[]; used: number } | null {
  const facts: KeyFact[] = []
  let lastListLine = 0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    if (!line.trim()) continue
    const top = /^[-*]\s+(.*)$/.exec(line)
    const nested = /^\s+[-*]\s+(.*)$/.exec(line)
    if (top) {
      const m = /^(?:\*\*)?([^:*]+?)(?::\*\*|\*\*:?|:)\s*(.*)$/.exec(top[1]!.trim())
      const label = (m ? m[1]! : top[1]!).trim()
      const value = m ? m[2]!.trim() : ''
      facts.push({ label, value: tidy(value), items: [] })
    } else if (nested && facts.length) {
      facts[facts.length - 1]!.items.push(tidy(nested[1]!))
    } else break
    lastListLine = i + 1
  }
  if (!facts.length) return null
  // Blank lines after the list belong to what follows.
  return { facts, used: lastListLine }
}

const tidy = (s: string) => s.trim().replace(/[,.]+$/, '').trim()

/**
 * Key facts as a grid: short facts side by side, then lists (Activities) across the full
 * width, so a short fact like Status never sits alone under a list.
 */
export function KeyFacts({ facts, last = false }: { facts: KeyFact[]; last?: boolean }) {
  const ordered = [...facts.filter((f) => !f.items.length), ...facts.filter((f) => f.items.length)]
  return (
    <dl className={`not-prose mt-10 ${last ? '' : 'mb-10'} grid grid-cols-2 gap-x-8 gap-y-6 border-y border-rule py-6 md:grid-cols-4`}>
      {ordered.map((f) => (
        <div key={f.label} className={f.items.length ? 'col-span-full' : ''}>
          <dt className="label text-muted">{f.label}</dt>
          {f.value && <dd className="mt-1.5 text-[17px] leading-snug">{f.value}</dd>}
          {f.items.length > 0 && (
            <dd className="mt-2.5">
              <ul className="flex flex-wrap gap-2">
                {f.items.map((item) => (
                  <li key={item} className="rounded-full border border-rule px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}
