import React from 'react';
import { ArrowUpRight, Headphones, Play } from 'lucide-react';
import type { FeatTrackItem } from '../types/archive';

interface FeatLyricsSectionProps {
  tracks: FeatTrackItem[];
}

export const FeatLyricsSection: React.FC<FeatLyricsSectionProps> = ({ tracks }) => {
  return (
    <section id="feat-lyrics" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
              02 · COLLABORATIONS &amp; ICONIC LINES
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              经典 Feat 合作曲与标志性歌词
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#a1a6b0] sm:text-sm">
            除了个人专辑，Asen 与马思唯、THOME、李佳隆、MAC OVA SEAS、付思遥、Mula Sakee 等合作了大量出圈热单。每首均附标志性歌词/记忆点与网易云直达链接。
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {tracks.map((track, idx) => (
            <article
              key={track.id}
              className="archive-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] text-[#6e7480]">
                  <span>
                    {String(idx + 1).padStart(2, '0')} · {track.year} · {track.tag}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">《{track.title}》</h3>
                  <span className="text-xs text-[#a1a6b0]">{track.collaborators}</span>
                </div>

                {/* Highlighted Iconic Lyric / Signature Hook */}
                <blockquote className="mt-3 border-l-2 border-[#d6b27c] pl-3.5 text-sm font-medium leading-relaxed text-[#f0dec0]">
                  {track.iconicLyric}
                </blockquote>

                <p className="mt-2.5 text-xs leading-relaxed text-[#8d939e]">
                  {track.context}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/8 pt-3 text-xs">
                {track.neteaseUrl && (
                  <a
                    href={track.neteaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[#d6b27c]"
                  >
                    <Headphones className="h-3.5 w-3.5 text-[#d6b27c]" />
                    <span>网易云听这首</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {track.bilibiliUrl && (
                  <a
                    href={track.bilibiliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#a1a6b0] transition-colors hover:text-white"
                  >
                    <Play className="h-3 w-3" />
                    <span>B站影像 / 现场</span>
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
