import React from 'react';
import { ArrowUpRight, Headphones, Play } from 'lucide-react';
import type { FeatTrackItem } from '../types/archive';
import { NetEaseLink } from './NetEaseLink';

interface FeatLyricsSectionProps {
  tracks: FeatTrackItem[];
}

export const FeatLyricsSection: React.FC<FeatLyricsSectionProps> = ({ tracks }) => {
  return (
    <section id="feat-lyrics" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-index text-[11px] tracking-[0.18em] text-[#d4b483] uppercase">
              02 / COLLABORATIONS &amp; ICONIC LINES
            </p>
            <h2 className="mt-2 flex items-baseline gap-3">
              <span className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                Features
              </span>
              <span className="text-lg font-light tracking-[0.08em] text-[#9b9a94]">
                合作热单与标志性歌词
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5f5e59]">
            精选 10 首最出圈的合作曲目，提炼标志性歌词与背景记忆点，点击歌名直连网易云客户端收听。
          </p>
        </div>

        {/* Clean Editorial Index List — No Boxy Clutter */}
        <div className="border-t border-white/[0.08]">
          {tracks.map((track, idx) => (
            <article
              key={track.id}
              className="editorial-row grid gap-4 py-6 sm:grid-cols-[44px_1.1fr_1.4fr_auto] sm:items-baseline"
            >
              <div className="font-mono-index text-xs text-[#5f5e59]">
                {String(idx + 1).padStart(2, '0')}
              </div>

              <div>
                <h3 className="text-base font-medium text-[#f0efe9]">《{track.title}》</h3>
                <div className="mt-1 text-xs text-[#9b9a94]">{track.collaborators}</div>
                <div className="mt-1 font-mono-index text-[10px] text-[#5f5e59]">
                  {track.year} · {track.tag}
                </div>
              </div>

              <div>
                <p className="text-sm font-light leading-relaxed text-[#d4b483]">
                  {track.iconicLyric}
                </p>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[#9b9a94]">
                  {track.context}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs sm:justify-end">
                {track.neteaseUrl && (
                  <NetEaseLink
                    url={track.neteaseUrl}
                    className="inline-flex items-center gap-1 text-[#f0efe9] transition-colors hover:text-[#d4b483]"
                  >
                    <Headphones className="h-3.5 w-3.5 text-[#d4b483]" />
                    <span>网易云</span>
                  </NetEaseLink>
                )}
                {track.bilibiliUrl && (
                  <a
                    href={track.bilibiliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
                  >
                    <Play className="h-3 w-3" />
                    <span>B站</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
