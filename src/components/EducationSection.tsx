import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION.map((item) => (
            <div
              key={item.degree}
              className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#17171b] p-6"
            >
              <div>
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug text-white">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-300">{item.institution}</p>
              </div>

              <p className="mt-4 text-xs font-medium tracking-wide text-amber-300">
                {item.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
