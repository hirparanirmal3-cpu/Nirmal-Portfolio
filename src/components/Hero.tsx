import { useState } from 'react';
import { ArrowRight, Check, Download, Mail } from 'lucide-react';
import { HERO_STATS, SITE_CONFIG } from '../data/portfolioData';
import { LinkedInIcon } from './SocialIcons';

interface HeroProps {
  onViewWork: () => void;
}

export function Hero({ onViewWork }: HeroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_CONFIG.email
  )}`;

  const handleEmailClick = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.email).catch(() => {});
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  return (
    <section id="home" className="border-b border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300">
            {SITE_CONFIG.role}
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {SITE_CONFIG.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {SITE_CONFIG.heroDescription}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 sm:ml-2">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171b] text-zinc-300 transition-colors hover:border-amber-500/50 hover:text-amber-300"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEmailClick}
                aria-label={`Email ${SITE_CONFIG.email}`}
                title={`Send email to ${SITE_CONFIG.email}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-[#17171b] px-3 text-zinc-300 transition-colors hover:border-amber-500/50 hover:text-amber-300"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span className="text-xs font-medium text-emerald-300">
                      Copied!
                    </span>
                  </>
                ) : (
                  <Mail className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            </div>
          </div>
        </div>

        {/* Professional Statistics */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-800/90 bg-[#17171b] px-5 py-4"
            >
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
