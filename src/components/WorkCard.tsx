import type { CaseStudy } from '../content'
import { href } from '../router'

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <a
      href={href.work(study.slug)}
      className="group flex flex-col"
    >
      <div className="aspect-[16/10] overflow-hidden bg-rule/50">
        {study.cover && (
          <img
            src={study.cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 pt-4">
        <p className="label text-muted">
          {[study.client, study.year].filter(Boolean).join(' · ')}
        </p>
        <h3 className="font-display text-[22px] leading-snug text-balance underline-offset-4 group-hover:text-accent group-hover:underline">{study.headline}</h3>
        {study.categories.length > 0 && (
          <p className="mt-auto pt-2 text-[13px] text-muted">{study.categories.join(', ')}</p>
        )}
      </div>
    </a>
  )
}
