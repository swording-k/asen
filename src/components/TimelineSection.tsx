import React, { useMemo, useState } from 'react';
import { Disc3, ExternalLink, MapPin, Play, Sparkles } from 'lucide-react';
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
  { key: 'media', label: '演讲与采访', categories: ['media'] },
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

  // Track which era headers we've already rendered
  const renderedEras = new Set<string>();

  return (
    <section id="timeline" className="relative border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#d4a367] uppercase">
              03 · COMPLETE CHRONOLOGY · 1996 — 2026
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              艾志恒 Asen 完整生平编年史
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9aa7b8]">
              四大篇章、11 个核实年份节点。支持按维度筛选，每一张重要唱片与影像均可一键联动黑胶书架或直达核实视频。
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="生平筛选">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-[#edf1f5] text-[#07090d]'
                      : 'border border-white/12 bg-white/[0.03] text-[#9aa7b8] hover:border-white/25 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Sticky Year Strip */}
        <div className="sticky top-16 z-30 -mx-4 mb-8 border-y border-white/8 bg-[#07090d]/90 px-4 py-2.5 backdrop-blur-xl lg:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {filteredTimeline.map((item) => (
              <a
                key={item.year}
                href={`#${item.anchorId}`}
                className={`shrink-0 rounded-full px-3 py-1 font-mono-tech text-xs transition ${
                  activeYear === item.year
                    ? 'bg-[#d4a367] font-semibold text-[#07090d]'
                    : 'bg-white/[0.05] text-[#9aa7b8]'
                }`}
              >
                {item.year}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_170px]">
          {/* Main Timeline Column */}
          <div className="space-y-12">
            {filteredTimeline.map((yearBlock) => {
              const era = eraById.get(yearBlock.eraId);
              const showEraBanner = era && !renderedEras.has(era.id);
              if (era) renderedEras.add(era.id);

              return (
                <div key={yearBlock.year} id={yearBlock.anchorId} className="scroll-mt-28">
                  {/* Era Chapter Banner */}
                  {showEraBanner && era && (
                    <div className="mb-8 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.05] via-white/[0.02] to-transparent p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: era.accentHex }}
                          />
                          <span
                            className="font-mono-tech text-xs font-semibold tracking-[0.2em]"
                            style={{ color: era.accentHex }}
                          >
                            {era.code} · {era.yearRange}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[11px] text-[#647285] uppercase">
                          {era.enTitle}
                        </span>
                      </div>
                      <h3 className="mt-2 font-editorial text-2xl font-bold text-white">
                        {era.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#9aa7b8]">{era.summary}</p>
                    </div>
                  )}

                  {/* Year Row */}
                  <div className="relative pl-6 sm:pl-10">
                    {/* Vertical Axis Line */}
                    <div
                      aria-hidden="true"
                      className="absolute top-2 bottom-0 left-1.5 w-px bg-gradient-to-b from-[#d4a367]/60 via-white/12 to-transparent sm:left-2.5"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute top-2 left-0 h-3.5 w-3.5 rounded-full border-2 border-[#07090d] shadow sm:left-1"
                      style={{ backgroundColor: era?.accentHex ?? '#d4a367' }}
                    />

                    {/* Year Heading */}
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                          {yearBlock.year}
                        </span>
                        <span className="text-sm font-medium text-[#f2d6b3]">
                          {yearBlock.chapterLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#647285]">
                          <MapPin className="h-3 w-3" />
                          {yearBlock.location}
                        </span>
                      </div>

                      {/* Linked Afee Episodes */}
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
                              className="inline-flex items-center gap-1 rounded-full border border-[#d4a367]/30 bg-[#d4a367]/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#f4d7b0] transition hover:bg-[#d4a367]/22"
                            >
                              <span>阿菲 {ep.episodeNumber}</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    {/* Event Cards */}
                    <div className="space-y-4">
                      {yearBlock.events.map((ev) => {
                        const linkedAlbum = ev.albumRefId ? albumsById.get(ev.albumRefId) : undefined;
                        return (
                          <article
                            key={ev.id}
                            className={`glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6 ${
                              ev.isAlbumHighlight
                                ? 'border-[#d4a367]/35 bg-gradient-to-br from-[#d4a367]/[0.08] via-[#111622]/90 to-[#0b0e15]/95'
                                : ''
                            }`}
                          >
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  {ev.dateLabel && (
                                    <span className="font-mono-tech text-xs text-[#6ca9bf]">
                                      {ev.dateLabel}
                                    </span>
                                  )}
                                  {ev.isMilestone && (
                                    <span className="inline-flex items-center gap-1 rounded bg-[#d4a367]/18 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#f4d7b0]">
                                      <Sparkles className="h-2.5 w-2.5" />
                                      关键节点
                                    </span>
                                  )}
                                  {ev.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#9aa7b8]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <h4 className="mt-2.5 text-lg font-bold leading-snug text-[#edf1f5]">
                                  {ev.title}
                                </h4>
                                <p className="mt-2 text-sm leading-relaxed text-[#9aa7b8]">
                                  {ev.summary}
                                </p>

                                {/* Action Buttons */}
                                {(ev.videoUrl || linkedAlbum) && (
                                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                                    {linkedAlbum && (
                                      <button
                                        type="button"
                                        onClick={() => onSelectAlbum(linkedAlbum.id)}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a367]/40 bg-[#d4a367]/12 px-3.5 py-1.5 text-xs font-medium text-[#f4d7b0] transition hover:bg-[#d4a367]/24"
                                      >
                                        <Disc3 className="h-3.5 w-3.5" />
                                        <span>在黑胶书架查看《{linkedAlbum.title}》</span>
                                      </button>
                                    )}
                                    {ev.videoUrl && (
                                      <a
                                        href={ev.videoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-[#6ca9bf]/40 bg-[#6ca9bf]/12 px-3.5 py-1.5 text-xs font-medium text-[#bae4f2] transition hover:bg-[#6ca9bf]/24 hover:text-white"
                                      >
                                        <Play className="h-3 w-3" />
                                        <span>{ev.videoLabel ?? '查看核实影像'}</span>
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                    )}
                                  </div>
                                )}
                              </div>

                              {/* Linked Real Album Cover Thumbnail */}
                              {linkedAlbum && (
                                <button
                                  type="button"
                                  onClick={() => onSelectAlbum(linkedAlbum.id)}
                                  title={`查看《${linkedAlbum.title}》详情`}
                                  className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 shadow-lg transition hover:border-[#d4a367]/60 sm:h-28 sm:w-28"
                                >
                                  <img
                                    src={resolveAlbumCover(linkedAlbum)}
                                    alt={`${linkedAlbum.title} 封面`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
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

          {/* Desktop Sticky Year Ruler */}
          <aside className="hidden lg:block" aria-label="年代标尺">
            <div className="sticky top-24 rounded-2xl border border-white/8 bg-[#0c1018]/80 p-4 backdrop-blur-xl">
              <div className="mb-3 font-mono-tech text-[10px] tracking-[0.2em] text-[#647285] uppercase">
                YEAR RULER
              </div>
              <ul className="space-y-1">
                {filteredTimeline.map((item) => {
                  const isActive = activeYear === item.year;
                  return (
                    <li key={item.year}>
                      <a
                        href={`#${item.anchorId}`}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 font-mono-tech text-xs transition ${
                          isActive
                            ? 'bg-[#d4a367]/16 font-semibold text-[#f4d7b0] ring-1 ring-[#d4a367]/35'
                            : 'text-[#647285] hover:bg-white/[0.04] hover:text-[#edf1f5]'
                        }`}
                      >
                        <span>{item.year}</span>
                        {item.hasAlbumMilestone && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#d4a367]" title="核心专辑年份" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
