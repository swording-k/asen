import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Disc, MapPin } from 'lucide-react';
import type { AfeeEpisode, AlbumRelease, Era, EventCategory, TimelineYear } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';

interface TimelineSectionProps {
  eras: Era[];
  timeline: TimelineYear[];
  albumsById: Map<string, AlbumRelease>;
  afeeById: Map<string, AfeeEpisode>;
  activeYear: number;
  onSelectAlbum: (albumId: string) => void;
}

type FilterKey = 'all' | 'works' | 'bio' | 'stage' | 'media';

const FILTER_TABS: { key: FilterKey; label: string; categories: EventCategory[] | null }[] = [
  { key: 'all', label: '全部历程', categories: null },
  { key: 'works', label: '专辑与作品', categories: ['album', 'release'] },
  { key: 'bio', label: '生平与厂牌', categories: ['bio', 'collective'] },
  { key: 'stage', label: '舞台与巡演', categories: ['stage'] },
  { key: 'media', label: '演讲与专访', categories: ['media'] },
];

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  eras,
  timeline,
  albumsById,
  afeeById,
  activeYear,
  onSelectAlbum,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const eraById = useMemo(() => new Map(eras.map((e) => [e.id, e])), [eras]);

  const filteredTimeline = useMemo(() => {
    const allowed = FILTER_TABS.find((t) => t.key === filter)?.categories ?? null;
    if (!allowed) return timeline;
    return timeline
      .map((y) => ({
        ...y,
        events: y.events.filter((ev) => allowed.includes(ev.category)),
      }))
      .filter((y) => y.events.length > 0);
  }, [timeline, filter]);

  const renderedEras = new Set<string>();

  return (
    <section id="timeline" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
              03 · CHRONOLOGY · 1996—2026
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              艾志恒 Asen 完整人物编年史
            </h2>
            <p className="mt-1.5 text-xs text-[#a1a6b0] sm:text-sm">
              参考人物志档案索引方式：每个年份节点直接挂载对应网易云专辑、官方 MV、纪录片、高校演讲与阿菲《人物开荒》对应集数。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="编年筛选">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.key
                    ? 'bg-[#ededef] text-[#0b0c0e]'
                    : 'border border-white/12 bg-[#121417] text-[#a1a6b0] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Year Quick Jump */}
        <div className="sticky top-14 z-30 -mx-4 mb-8 border-y border-white/10 bg-[#0b0c0e]/95 px-4 py-2 backdrop-blur-md lg:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {filteredTimeline.map((item) => (
              <a
                key={item.year}
                href={`#${item.anchorId}`}
                className={`shrink-0 px-2.5 py-1 font-mono-tech text-xs ${
                  activeYear === item.year
                    ? 'bg-[#d6b27c] font-semibold text-[#0b0c0e]'
                    : 'bg-[#121417] text-[#a1a6b0]'
                }`}
              >
                {item.year}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_140px]">
          <div className="space-y-10">
            {filteredTimeline.map((yearBlock) => {
              const era = eraById.get(yearBlock.eraId);
              const showEraBanner = era && !renderedEras.has(era.id);
              if (era) renderedEras.add(era.id);

              return (
                <div key={yearBlock.year} id={yearBlock.anchorId} className="scroll-mt-24">
                  {showEraBanner && era && (
                    <div className="mb-6 border-t-2 border-[#d6b27c] bg-[#121417] p-5">
                      <div className="flex items-center justify-between font-mono-tech text-xs text-[#d6b27c]">
                        <span>{era.code}</span>
                        <span>{era.yearRange}</span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold text-white">{era.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#a1a6b0] sm:text-sm">
                        {era.summary}
                      </p>
                    </div>
                  )}

                  <div className="border-l border-white/12 pl-5 sm:pl-7">
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-mono-tech text-2xl font-bold text-white sm:text-3xl">
                          {yearBlock.year}
                        </span>
                        <span className="text-sm font-semibold text-[#d6b27c]">
                          {yearBlock.chapterLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#6e7480]">
                          <MapPin className="h-3 w-3" />
                          {yearBlock.location}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {yearBlock.afeeEpisodeIds.map((epId) => {
                          const ep = afeeById.get(epId);
                          if (!ep) return null;
                          return (
                            <a
                              key={epId}
                              href={ep.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-white/12 bg-[#121417] px-2 py-0.5 font-mono-tech text-[11px] text-[#d6b27c] transition-colors hover:border-[#d6b27c]"
                            >
                              <span>阿菲 {ep.episodeNumber}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {yearBlock.events.map((ev) => {
                        const linkedAlbum = ev.albumRefId ? albumsById.get(ev.albumRefId) : undefined;
                        return (
                          <article key={ev.id} className="archive-card p-5">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px]">
                                  {ev.dateLabel && (
                                    <span className="text-[#d6b27c]">{ev.dateLabel}</span>
                                  )}
                                  {ev.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="border border-white/10 bg-[#0b0c0e] px-2 py-0.5 text-[#8d939e]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <h4 className="mt-2.5 text-base font-bold leading-snug text-white sm:text-lg">
                                  {ev.title}
                                </h4>
                                <p className="mt-2 text-sm leading-relaxed text-[#a1a6b0]">
                                  {ev.summary}
                                </p>

                                {/* Multi-link Archival Bar (sunge.online style dense links) */}
                                {(ev.links?.length || linkedAlbum) && (
                                  <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-3">
                                    {linkedAlbum && (
                                      <button
                                        type="button"
                                        onClick={() => onSelectAlbum(linkedAlbum.id)}
                                        className="inline-flex items-center gap-1.5 border border-[#d6b27c]/40 bg-[#d6b27c]/10 px-2.5 py-1 text-xs font-medium text-[#f0dec0] transition-colors hover:bg-[#d6b27c]/20"
                                      >
                                        <Disc className="h-3.5 w-3.5" />
                                        <span>书架查看《{linkedAlbum.title}》</span>
                                      </button>
                                    )}
                                    {ev.links?.map((link) => (
                                      <a
                                        key={link.url}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 border border-white/12 bg-[#0b0c0e] px-2.5 py-1 text-xs text-[#d8dce3] transition-colors hover:border-[#d6b27c] hover:text-[#d6b27c]"
                                      >
                                        <span className="font-mono-tech text-[10px] text-[#6e7480]">
                                          [{link.platform}]
                                        </span>
                                        <span>{link.label}</span>
                                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                                      </a>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {linkedAlbum && (
                                <button
                                  type="button"
                                  onClick={() => onSelectAlbum(linkedAlbum.id)}
                                  className="h-20 w-20 shrink-0 overflow-hidden border border-white/15 bg-[#0b0c0e] sm:h-24 sm:w-24"
                                  title={`查看《${linkedAlbum.title}》`}
                                >
                                  <img
                                    src={resolveAlbumCover(linkedAlbum)}
                                    alt={`${linkedAlbum.title} 封面`}
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                </button>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Year Index */}
          <aside className="hidden lg:block" aria-label="年份目录">
            <div className="sticky top-20 border border-white/10 bg-[#121417] p-3">
              <div className="mb-2 border-b border-white/8 pb-2 font-mono-tech text-[10px] tracking-widest text-[#6e7480] uppercase">
                YEAR INDEX
              </div>
              <ul className="space-y-0.5">
                {filteredTimeline.map((item) => (
                  <li key={item.year}>
                    <a
                      href={`#${item.anchorId}`}
                      className={`flex items-center justify-between px-2 py-1 font-mono-tech text-xs transition-colors ${
                        activeYear === item.year
                          ? 'bg-[#d6b27c] font-semibold text-[#0b0c0e]'
                          : 'text-[#8d939e] hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <span>{item.year}</span>
                      {item.hasAlbumMilestone && <span className="text-[10px]">●</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
