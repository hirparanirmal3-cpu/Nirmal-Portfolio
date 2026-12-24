import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-6">
          {EXPERIENCE.map((item) => (
            <div
              key={`${item.company}-${item.role}`}
              className="rounded-xl border border-zinc-800/90 bg-[#17171b] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-amber-300">
                      {item.company}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center rounded-md border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300">
                  {item.period}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-zinc-800/80 pt-5">
                {item.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
