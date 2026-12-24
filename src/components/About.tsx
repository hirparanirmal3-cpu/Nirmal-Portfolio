import { ABOUT_PARAGRAPHS } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            About Me
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
