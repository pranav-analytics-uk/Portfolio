import FadeIn from './FadeIn';
import { MagnifyGroup, MagnifyItem } from './Magnify';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILLS } from '../data';

const BORDER = '1px solid rgb(var(--charcoal) / 0.15)';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="rounded-t-[40px] bg-surface px-5 pb-32 pt-20 sm:rounded-t-[50px] sm:px-8 sm:pb-36 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pb-44 md:pt-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center font-black uppercase leading-none tracking-tight text-charcoal sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Experience
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        <MagnifyGroup max={1.04} range={360}>
        {EXPERIENCE.map((job, i) => (
          <MagnifyItem key={job.company} className="bg-surface">
          <FadeIn
            delay={i * 0.1}
            className="flex flex-col items-start gap-3 py-8 sm:flex-row sm:gap-10 sm:py-10 md:gap-14 md:py-12"
            style={{ borderTop: BORDER, borderBottom: i === EXPERIENCE.length - 1 ? BORDER : undefined }}
          >
            <span
              className="shrink-0 font-black leading-none text-charcoal"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-2 text-charcoal sm:pt-1 md:pt-3">
              <span className="text-xs font-medium uppercase tracking-widest opacity-50 sm:text-sm">
                {job.company} · {job.period} · {job.place}
              </span>
              <h3 className="font-medium uppercase leading-tight" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {job.role}
              </h3>
              <p
                className="max-w-2xl font-light leading-relaxed"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
              >
                {job.description}
              </p>
            </div>
          </FadeIn>
          </MagnifyItem>
        ))}
        </MagnifyGroup>

        <FadeIn className="mt-16 text-charcoal sm:mt-20 md:mt-24">
          <h3 className="mb-6 font-black uppercase" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            Skills &amp; Tools
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {SKILLS.map((g) => (
              <div key={g.group}>
                <p className="mb-3 text-xs font-medium uppercase tracking-widest opacity-50 sm:text-sm">{g.group}</p>
                <MagnifyGroup as="ul" max={1.14} range={130} className="flex flex-wrap gap-2.5">
                  {g.items.map((s) => (
                    <MagnifyItem
                      as="li"
                      key={s}
                      className="rounded-full border border-charcoal/20 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-charcoal"
                    >
                      {s}
                    </MagnifyItem>
                  ))}
                </MagnifyGroup>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-12 text-charcoal sm:mt-20 md:grid-cols-2">
          <FadeIn>
            <h3 className="mb-6 font-black uppercase" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              Education
            </h3>
            <ul className="flex flex-col gap-5">
              {EDUCATION.map((e) => (
                <li key={e.school}>
                  <p className="font-medium uppercase" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
                    {e.school}
                  </p>
                  <p className="font-light opacity-60">
                    {e.degree} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h3 className="mb-6 font-black uppercase" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              Certifications
            </h3>
            <ul className="flex flex-col gap-3">
              {CERTIFICATIONS.map((c) => (
                <li key={c} className="font-light opacity-70" style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}>
                  {c}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
