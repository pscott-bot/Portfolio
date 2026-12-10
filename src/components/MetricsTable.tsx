import type { Metric } from '../featured'

/** A case study's results in numbers: a big figure, then what it means, in ruled rows. */
export function MetricsTable({ metrics }: { metrics: Metric[] }) {
  return (
    <table className="mb-8 w-full border-collapse text-left">
      <caption className="sr-only">Results in numbers</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Measure</th>
          <th scope="col">What it means</th>
        </tr>
      </thead>
      <tbody>
        {metrics.map((m) => (
          <tr key={m.label} className="border-t border-rule last:border-b">
            <th scope="row" className="w-[40%] py-4 pr-6 align-top font-display text-[clamp(28px,3.5vw,40px)] leading-none">
              {m.value}
            </th>
            <td className="py-4 align-top text-[17px] text-muted">{m.label}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
