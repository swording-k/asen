import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Disc } from 'lucide-react';
import type { AfeeEpisode, AlbumRelease, Era, EventCategory, TimelineYear } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';
import { NetEaseLink } from './NetEaseLink';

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
  { key: 'all', label: '全部', categories: null },
  { key: 'works', label: '专辑与作品', categories: ['album', 'release'] },
  { key: 'bio', label: '生平与厂牌', categories: ['bio', 'collective'] },
  { key: 'stage', label: '舞台巡演', categories: ['stage'] },
  { key: 'media', label: '演讲专访', categories: ['media'] },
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
    <section id="timeline" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-index text-[11px] tracking-[0.18em] text-[#d4b483] uppercase">
              03 / CHRONOLOGY · 1996—2026
            </p>
            <h2 className="mt-2 flex items-baseline gap-3">
              <span className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                Timeline
              </span>
              <span className="text-lg font-light tracking-[0.08em] text-[#9b9a94]">
                完整人物编年史
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 border-b border-white/[0.08] pb-2" role="tablist">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`text-xs transition-colors ${
                  filter === tab.key
                    ? 'font-medium text-[#d4b483]'
                    : 'text-[#5f5e59] hover:text-[#f0efe9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Minimal Year Strip */}
        <div className="sticky top-14 z-30 -mx-5 mb-12 border-y border-white/[0.08] bg-[#0a0a0b]/92 px-5 py-2.5 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div className="flex items-center gap-4 overflow-x-auto font-mono-index text-xs">
            {filteredTimeline.map((item) => (
              <a
                key={item.year}
                href={`#${item.anchorId}`}
                className={`shrink-0 transition-colors ${
                  activeYear === item.year
                    ? 'text-[#d4b483]'
                    : 'text-[#5f5e59] hover:text-[#f0efe9]'
                }`}
              >
                {item.year}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {filteredTimeline.map((yearBlock) => {
            const era = eraById.get(yearBlock.eraId);
            const showEra = era && !renderedEras.has(era.id);
            if (era) renderedEras.add(era.id);

            return (
              <div key={yearBlock.year} id={yearBlock.anchorId} className="scroll-mt-28">
                {showEra && era && (
                  <div className="mb-10 border-t border-[#d4b483]/45 pt-5">
                    <div className="flex items-baseline justify-between font-mono-index text-[11px] tracking-[0.16em] text-[#d4b483]">
                      <span>{era.code}</span>
                      <span>{era.yearRange}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-medium tracking-wide text-[#f0efe9]">
                      {era.title}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-xs font-light leading-relaxed text-[#9b9a94]">
                      {era.summary}
                    </p>
                  </div>
                )}

                <div className="grid gap-6 md:grid-cols-[150px_1fr]">
                  {/* Left Year Column */}
                  <div className="md:pt-1">
                    <div className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                      {yearBlock.year}
                    </div>
                    <div className="mt-1 text-xs text-[#d4b483]">{yearBlock.chapterLabel}</div>
                    <div className="mt-1 font-mono-index text-[10px] text-[#5f5e59]">
                      {yearBlock.location}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {yearBlock.afeeEpisodeIds.map((epId) => {
                        const ep = afeeById.get(epId);
                        if (!ep) return null;
                        return (
                          <a
                            key={epId}
                            href={ep.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-mono-index text-[10px] text-[#9b9a94] underline-offset-4 hover:text-[#d4b483] hover:underline"
                          >
                            <span>阿菲 {ep.episodeNumber}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Events Column — Clean Editorial Rows */}
                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {yearBlock.events.map((ev) => {
                      const linkedAlbum = ev.albumRefId ? albumsById.get(ev.albumRefId) : undefined;
                      return (
                        <article key={ev.id} className="py-6 first:pt-5">
                          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex-1">
                              {ev.dateLabel && (
                                <div className="mb-1.5 font-mono-index text-[11px] text-[#d4b483]">
                                  {ev.dateLabel}
                                </div>
                              )}
                              <h4 className="text-base font-medium leading-snug text-[#f0efe9] sm:text-lg">
                                {ev.title}
                              </h4>
                              <p className="mt-2 text-sm font-light leading-[1.85] text-[#9b9a94]">
                                {ev.summary}
                              </p>

                              {/* Dense, Clean Link Strip */}
                              {(ev.links?.length || linkedAlbum) && (
                                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                                  {linkedAlbum && (
                                    <button
                                      type="button"
                                      onClick={() => onSelectAlbum(linkedAlbum.id)}
                                      className="inline-flex items-center gap-1 text-[#d4b483] hover:underline"
                                    >
                                      <Disc className="h-3.5 w-3.5" />
                                      <span>唱片柜查看《{linkedAlbum.title}》</span>
                                    </button>
                                  )}
                                  {ev.links?.map((link) =>
                                    link.platform === '网易云音乐' ? (
                                      <NetEaseLink
                                        key={link.url}
                                        url={link.url}
                                        className="inline-flex items-center gap-1 text-[#f0efe9] underline-offset-4 transition-colors hover:text-[#d4b483] hover:underline"
                                      >
                                        <span className="font-mono-index text-[10px] text-[#5f5e59]">
                                          [网易云]
                                        </span>
                                        <span>{link.label}</span>
                                        <ArrowUpRight className="h-3 w-3" />
                                      </NetEaseLink>
                                    ) : (
                                      <a
                                        key={link.url}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[#c6c5be] underline-offset-4 transition-colors hover:text-[#d4b483] hover:underline"
                                      >
                                        <span className="font-mono-index text-[10px] text-[#5f5e59]">
                                          [{link.platform}]
                                        </span>
                                        <span>{link.label}</span>
                                        <ArrowUpRight className="h-3 w-3" />
                                      </a>
                                    )
                                  )}
                                </div>
                              )}
                            </div>

                            {linkedAlbum && (
                              <button
                                type="button"
                                onClick={() => onSelectAlbum(linkedAlbum.id)}
                                className="h-18 w-18 shrink-0 overflow-hidden border border-white/12 bg-[#111113] transition-opacity hover:opacity-85 sm:h-20 sm:w-20"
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
      </div>
    </section>
  );
};
