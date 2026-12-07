import type { CaseStudy } from '../content'
import { href } from '../router'

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <a
      href={href.work(study.slug)}
      className="group flex flex-col overflow-hidden rounded-xl border border-rule bg-surface transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.25)]"
    >
      <div className="aspect-[16/10] overflow-hidden bg-rule/50">
        {study.cover && (
          <img
            src={study.cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">
          {[study.client, study.year].filter(Boolean).join(' · ')}
        </p>
        <h3 className="font-serif text-[22px] leading-snug text-balance group-hover:text-accent">{study.headline}</h3>
        {study.categories.length > 0 && (
          <p className="mt-auto pt-2 text-[13px] text-muted">{study.categories.join(', ')}</p>
        )}
      </div>
    </a>
  )
}
