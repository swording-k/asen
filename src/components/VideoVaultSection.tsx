import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { VideoArchiveItem } from '../types/archive';

interface VideoVaultSectionProps {
  videos: VideoArchiveItem[];
}

type VideoTab = 'all' | 'speech_interview' | 'documentary' | 'official_mv' | 'rare_live';

export const VideoVaultSection: React.FC<VideoVaultSectionProps> = ({ videos }) => {
  const [tab, setTab] = useState<VideoTab>('all');

  const counts = useMemo(
    () => ({
      all: videos.length,
      speech_interview: videos.filter((v) => v.category === 'speech_interview').length,
      documentary: videos.filter((v) => v.category === 'documentary').length,
      official_mv: videos.filter((v) => v.category === 'official_mv').length,
      rare_live: videos.filter((v) => v.category === 'rare_live').length,
    }),
    [videos]
  );

  const tabs: { key: VideoTab; label: string }[] = [
    { key: 'all', label: `全部 (${counts.all})` },
    { key: 'speech_interview', label: `演讲 · 电台 · 专访 (${counts.speech_interview})` },
    { key: 'documentary', label: `纪录片 · 巡演全场 (${counts.documentary})` },
    { key: 'official_mv', label: `官方 MV (${counts.official_mv})` },
    { key: 'rare_live', label: `抽象名场面 · 冷门宝藏 (${counts.rare_live})` },
  ];

  const filtered = useMemo(() => {
    if (tab === 'all') return videos;
    return videos.filter((v) => v.category === tab);
  }, [videos, tab]);

  return (
    <section id="videos" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6">
          <div>
            <p className="font-mono-index text-[11px] tracking-[0.18em] text-[#d4b483] uppercase">
              04 / COMPLETE VIDEO &amp; RADIO INDEX
            </p>
            <h2 className="mt-2 flex items-baseline gap-3">
              <span className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                Archive
              </span>
              <span className="text-lg font-light tracking-[0.08em] text-[#9b9a94]">
                演讲、电台、纪录片、MV 与名场面
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-white/[0.08] pb-3">
            {tabs.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`text-xs transition-colors ${
                  tab === item.key
                    ? 'font-medium text-[#d4b483]'
                    : 'text-[#5f5e59] hover:text-[#f0efe9]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* High-Density Editorial Catalog Rows (sunge.online / Pitchfork index feel) */}
        <div className="divide-y divide-white/[0.08]">
          {filtered.map((vid) => (
            <a
              key={vid.id}
              href={vid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-row group grid gap-3 py-5 sm:grid-cols-[110px_1fr_auto] sm:items-baseline"
            >
              <div className="flex items-center gap-2 font-mono-index text-[11px] text-[#5f5e59] sm:flex-col sm:items-start sm:gap-0.5">
                <span className="text-[#d4b483]">{vid.badge}</span>
                <span>
                  {vid.year}
                  {vid.duration ? ` · ${vid.duration}` : ''}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-medium text-[#f0efe9] transition-colors group-hover:text-[#d4b483] sm:text-[15px]">
                  {vid.title}
                </h3>
                <p className="mt-1 text-xs font-light leading-relaxed text-[#9b9a94]">
                  {vid.note}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs sm:justify-end">
                <span className="font-mono-index text-[11px] text-[#5f5e59]">{vid.author}</span>
                <span className="inline-flex items-center gap-1 text-[#9b9a94] group-hover:text-[#f0efe9]">
                  <span>观看</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
