import { useState } from 'react';
import { Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { LinkedInIcon } from './SocialIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_CONFIG.email
  )}`;

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.email).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-800/90 bg-[#17171b] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s Work Together.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Open to Unity Game Developer and Gameplay Programmer opportunities, studio collaborations, and game development projects.
              </p>

              <div className="mt-6 space-y-3 text-sm text-zinc-300 sm:text-base">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-3 transition-colors hover:text-amber-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-500/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{SITE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/70 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-amber-500/50 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={SITE_CONFIG.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
