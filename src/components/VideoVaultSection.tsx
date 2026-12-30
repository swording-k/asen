import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { VideoArchiveItem } from '../types/archive';

interface VideoVaultSectionProps {
  videos: VideoArchiveItem[];
}

type VideoTab = 'all' | 'speech_interview' | 'documentary' | 'official_mv' | 'rare_live';

const TABS: { key: VideoTab; label: string }[] = [
  { key: 'all', label: '全部影像 (20)' },
  { key: 'speech_interview', label: '高校演讲与深度专访' },
  { key: 'documentary', label: '专辑纪录片与巡演全场' },
  { key: 'official_mv', label: '官方 MV' },
  { key: 'rare_live', label: '早期冷门与名场面' },
];

export const VideoVaultSection: React.FC<VideoVaultSectionProps> = ({ videos }) => {
  const [tab, setTab] = useState<VideoTab>('all');

  const filtered = useMemo(() => {
    if (tab === 'all') return videos;
    return videos.filter((v) => v.category === tab);
  }, [videos, tab]);

  return (
    <section id="videos" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
              04 · SPEECHES, INTERVIEWS, DOCUMENTARIES &amp; MVS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              演讲、专访、专辑纪录片与 MV 影像库
            </h2>
            <p className="mt-1.5 text-xs text-[#a1a6b0] sm:text-sm">
              完整归档北大演讲、观照 21 分钟专访、网易云官方专访、升音 Sound 与《NESA》/ DIGI GHETTO 纪录片、官方 MV 与早期珍稀现场。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  tab === item.key
                    ? 'bg-[#ededef] text-[#0b0c0e]'
                    : 'border border-white/12 bg-[#121417] text-[#a1a6b0] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vid) => (
            <a
              key={vid.id}
              href={vid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="archive-card group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                  <span className="text-[#d6b27c]">{vid.badge}</span>
                  <span className="inline-flex items-center gap-1 text-[#6e7480]">
                    {vid.duration && (
                      <>
                        <Clock className="h-3 w-3" />
                        <span>{vid.duration}</span>
                        <span>·</span>
                      </>
                    )}
                    <span>{vid.year}</span>
                  </span>
                </div>

                <h3 className="mt-2.5 text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#d6b27c] sm:text-[15px]">
                  {vid.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#a1a6b0]">{vid.note}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px]">
                <span className="truncate text-[#6e7480]">{vid.author}</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#ededef] group-hover:text-[#d6b27c]">
                  <span>观看原片</span>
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
