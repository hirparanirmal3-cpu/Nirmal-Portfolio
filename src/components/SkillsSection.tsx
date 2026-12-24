import { Cpu, Gamepad2, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Gamepad2> = {
  gamepad: Gamepad2,
  cpu: Cpu,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Core engines, languages, integrations, and development tools I work with.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];

            return (
              <div
                key={category.title}
                className="rounded-xl border border-zinc-800/90 bg-[#17171b] p-6 transition-colors duration-200 hover:border-amber-500/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-[#111113] px-3 py-1.5 text-sm text-zinc-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
