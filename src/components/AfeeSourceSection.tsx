import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { AfeeEpisode, CreditInfo, ExternalLinkItem } from '../types/archive';
import type { SiteVisitStats } from '../utils/analytics';
import { NetEaseLink } from './NetEaseLink';

interface AfeeSourceSectionProps {
  credit: CreditInfo;
  afeeSeries: AfeeEpisode[];
  externalLinks: ExternalLinkItem[];
  onJumpToYear: (year: number) => void;
  visitStats?: SiteVisitStats | null;
}

export const AfeeSourceSection: React.FC<AfeeSourceSectionProps> = ({
  credit,
  afeeSeries,
  externalLinks,
  onJumpToYear,
  visitStats,
}) => {
  const musicLinks = externalLinks.filter((l) => l.group === 'music');
  const interviewLinks = externalLinks.filter((l) => l.group === 'interview');

  return (
    <section id="afee-source" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Source Attribution Lead */}
        <div className="border-t border-[#d4b483]/50 pt-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-index text-[11px] tracking-[0.18em] text-[#d4b483] uppercase">
                05 / ORIGIN &amp; ATTRIBUTION
              </p>
              <h2 className="mt-2 flex flex-wrap items-baseline gap-3">
                <span className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                  Credits
                </span>
                <span className="text-lg font-light tracking-[0.06em] text-[#9b9a94]">
                  致敬抖音 / B站博主「{credit.creatorName}」
                </span>
              </h2>
              <p className="mt-4 text-sm font-light leading-[1.85] text-[#9b9a94]">
                本站的人物编年骨架与作品目录源自 <span className="text-[#f0efe9]">{credit.creatorName}</span> 整理的
                《人物开荒 · 艾志恒 Asen》抖音图文与 B 站六集深度视频（主笔{' '}
                <span className="text-[#d4b483]">{credit.leadWriter}</span>，副笔{' '}
                <span className="text-[#f0efe9]">{credit.coWriters.join(' / ')}</span>
                ）。希望以 Vol. 01 为起点，把《人物开荒》沉淀为长期可检索的中文说唱人物档案合集。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={credit.douyinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#f0efe9] px-5 py-2.5 text-xs font-medium text-[#0a0a0b] transition-colors hover:bg-[#d4b483]"
              >
                <span>阿菲抖音图文原帖</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={credit.bilibiliSpaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/15 px-5 py-2.5 text-xs text-[#f0efe9] transition-colors hover:border-[#d4b483] hover:text-[#d4b483]"
              >
                <span>B站开荒合集主页</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* All 6 Verified Direct Episodes */}
        <div className="mt-14 border-t border-white/[0.08]">
          {afeeSeries.map((ep) => (
            <div
              key={ep.id}
              className="editorial-row grid gap-3 py-5 sm:grid-cols-[110px_1fr_auto] sm:items-baseline"
            >
              <div className="font-mono-index text-xs">
                <span className="text-[#d4b483]">{ep.episodeNumber}</span>
                <span className="ml-2 text-[#5f5e59]">{ep.period}</span>
              </div>
              <div>
                <div className="text-sm font-medium text-[#f0efe9]">{ep.title}</div>
                <div className="mt-1 text-xs font-light text-[#9b9a94]">{ep.focusNote}</div>
              </div>
              <div className="flex items-center gap-4 text-xs sm:justify-end">
                <button
                  type="button"
                  onClick={() => onJumpToYear(ep.linkedYears[0])}
                  className="text-[#5f5e59] transition-colors hover:text-[#f0efe9]"
                >
                  {ep.linkedYears[0]} 年 →
                </button>
                <a
                  href={ep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#d4b483] hover:underline"
                >
                  <span>B站直达</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Official Channels & Press */}
        <div className="mt-14 grid gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-2">
          <div>
            <div className="mb-4 font-mono-index text-[11px] tracking-[0.16em] text-[#5f5e59] uppercase">
              STREAMING &amp; OFFICIAL
            </div>
            <div className="divide-y divide-white/[0.08]">
              {musicLinks.map((item) =>
                item.platform === '网易云音乐' ? (
                  <NetEaseLink
                    key={item.id}
                    url={item.url}
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <div>
                      <div className="text-sm text-[#f0efe9] group-hover:text-[#d4b483]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-xs font-light text-[#9b9a94]">{item.description}</p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5f5e59] group-hover:text-[#d4b483]" />
                  </NetEaseLink>
                ) : (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <div>
                      <div className="text-sm text-[#f0efe9] group-hover:text-[#d4b483]">
                        {item.title}
                      </div>
                      <p className="mt-0.5 text-xs font-light text-[#9b9a94]">{item.description}</p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5f5e59] group-hover:text-[#d4b483]" />
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <div className="mb-4 font-mono-index text-[11px] tracking-[0.16em] text-[#5f5e59] uppercase">
              PRESS &amp; INTERVIEWS
            </div>
            <div className="divide-y divide-white/[0.08]">
              {interviewLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-3.5"
                >
                  <div>
                    <div className="text-sm text-[#f0efe9] group-hover:text-[#d4b483]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs font-light text-[#9b9a94]">{item.description}</p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5f5e59] group-hover:text-[#d4b483]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-white/[0.08] pt-6 text-xs font-light leading-relaxed text-[#5f5e59]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[11px] text-[#9b9a94]">
            <span>
              {credit.seriesName} · {credit.volumeLabel} · Updated {credit.lastUpdated}
            </span>
            {visitStats && visitStats.pv > 0 && (
              <span className="text-[#5f5e59]">
                累计访问 {visitStats.pv.toLocaleString()} PV · {visitStats.uv.toLocaleString()} UV · 今日 {visitStats.todayDau.toLocaleString()} DAU
              </span>
            )}
          </div>
          <p className="mt-2 max-w-2xl">{credit.disclaimer}</p>
        </footer>
      </div>
    </section>
  );
};
