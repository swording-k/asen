import React, { useMemo, useState } from 'react';
import { Clock, ExternalLink, Film, Mic2, Play, Sparkles } from 'lucide-react';
import type { VideoArchiveItem } from '../types/archive';

interface VideoVaultSectionProps {
  videos: VideoArchiveItem[];
}

type VideoFilter = 'all' | 'official_mv' | 'rare_gem' | 'speech_doc' | 'live_collab';

const VIDEO_TABS: { key: VideoFilter; label: string }[] = [
  { key: 'all', label: '全部影像' },
  { key: 'speech_doc', label: '北大演讲与纪录片' },
  { key: 'official_mv', label: '官方 MV' },
  { key: 'rare_gem', label: '早期与小众宝藏' },
  { key: 'live_collab', label: '经典热单现场' },
];

export const VideoVaultSection: React.FC<VideoVaultSectionProps> = ({ videos }) => {
  const [tab, setTab] = useState<VideoFilter>('all');

  const spotlightVideos = useMemo(
    () => videos.filter((v) => v.category === 'speech_doc'),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    if (tab === 'all') return videos.filter((v) => v.category !== 'speech_doc');
    return videos.filter((v) => v.category === tab);
  }, [videos, tab]);

  return (
    <section id="videos" className="relative border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#6ca9bf] uppercase">
              04 · VERIFIED VIDEO &amp; SPEECH VAULT
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              影像档案馆 · 北大演讲、官方 MV 与小众宝藏
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9aa7b8]">
              全部 13 条均为核实可用的真实直达链接——覆盖北京大学 28 分钟完整演讲、《NESA》官方纪录片，以及从早期冷门神作到最新《根》官方 MV。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {VIDEO_TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  tab === item.key
                    ? 'bg-[#6ca9bf] text-[#07090d] font-semibold'
                    : 'border border-white/12 bg-white/[0.03] text-[#9aa7b8] hover:border-white/25 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top Spotlight: PKU Speech & NESA Documentary (shown on 'all') */}
        {tab === 'all' && spotlightVideos.length > 0 && (
          <div className="mb-8 grid gap-5 md:grid-cols-2">
            {spotlightVideos.map((vid, idx) => (
              <a
                key={vid.id}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-20 blur-3xl transition group-hover:opacity-35"
                  style={{ backgroundColor: idx === 0 ? '#6ca9bf' : '#d4a367' }}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a367]/40 bg-[#d4a367]/12 px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#f4d7b0]">
                    {idx === 0 ? <Mic2 className="h-3.5 w-3.5" /> : <Film className="h-3.5 w-3.5" />}
                    {vid.badge}
                  </span>
                  <div className="flex items-center gap-2 font-mono-tech text-xs text-[#9aa7b8]">
                    {vid.duration && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {vid.duration}
                      </span>
                    )}
                    <span>{vid.year}</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white transition group-hover:text-[#f4d7b0] sm:text-2xl">
                  {vid.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9aa7b8]">{vid.note}</p>

                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
                  <span className="text-[#647285]">{vid.platform} · {vid.author}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#6ca9bf] group-hover:text-white">
                    <Play className="h-3.5 w-3.5" />
                    <span>前往观看</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Video Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((vid) => (
            <a
              key={vid.id}
              href={vid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#f2d6b3]">
                    {vid.category === 'rare_gem' && <Sparkles className="h-2.5 w-2.5 text-[#d4a367]" />}
                    {vid.badge}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#647285]">
                    {vid.year} {vid.duration ? `· ${vid.duration}` : ''}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-[#edf1f5] transition group-hover:text-[#f4d7b0]">
                  {vid.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9aa7b8]">{vid.note}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3 text-[11px]">
                <span className="truncate text-[#647285]">{vid.author}</span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#6ca9bf] group-hover:text-white">
                  <span>B站直达</span>
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
