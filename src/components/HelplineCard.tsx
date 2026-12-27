import { PhoneCall, Shield } from 'lucide-react';
import { storeConfig } from '@/storeConfig';

export function HelplineCard() {
  return (
    <section id="helpline">
      <article className="flex items-start justify-between gap-4 rounded-xl border border-[#d97706] bg-[#fef3c7] p-4 sm:items-center sm:p-5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Shield className="h-4.5 w-4.5 shrink-0 text-[#92400e]" aria-hidden="true" />
            <h2 className="font-display text-[15px] font-bold text-[#92400e] sm:text-base">
              {storeConfig.helpline.title}
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[#92400e] sm:text-[13px]">
            {storeConfig.helpline.description}
          </p>
          <p className="mt-0.5 font-mono text-[13px] font-semibold text-[#92400e] tabular-nums">
            Toll-Free: {storeConfig.helpline.tollFreeDisplay}
          </p>
        </div>

        <a
          href={`tel:${storeConfig.helpline.tollFreeTel}`}
          aria-label={`Call ${storeConfig.helpline.title}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#92400e] text-[#fef3c7] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92400e]"
        >
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
        </a>
      </article>
    </section>
  );
}
