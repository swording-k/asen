import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { AfeeEpisode, CreditInfo, ExternalLinkItem } from '../types/archive';

interface AfeeSourceSectionProps {
  credit: CreditInfo;
  afeeSeries: AfeeEpisode[];
  externalLinks: ExternalLinkItem[];
  onJumpToYear: (year: number) => void;
}

export const AfeeSourceSection: React.FC<AfeeSourceSectionProps> = ({
  credit,
  afeeSeries,
  externalLinks,
  onJumpToYear,
}) => {
  const musicLinks = externalLinks.filter((l) => l.group === 'music');
  const interviewLinks = externalLinks.filter((l) => l.group === 'interview');

  return (
    <section id="afee-source" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Source Attribution Banner */}
        <div className="border border-[#d6b27c]/40 bg-[#121417] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
                06 · CONTENT ORIGIN &amp; ATTRIBUTION
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                内容源自抖音 / B站博主「{credit.creatorName}」《人物开荒》
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a6b0]">
                本站人物编年脉络与作品目录整理源自 <strong className="text-white">{credit.creatorName}</strong> 的
                《人物开荒 · 艾志恒 Asen》抖音图文与 B 站六集深度长视频。旨在将散落在视频平台中的珍贵中文说唱史料沉淀为长期可检索、可持续更新的人物编年网站（Vol. 01）。
              </p>
              <div className="mt-3 flex flex-wrap gap-3 font-mono-tech text-xs text-[#a1a6b0]">
                <span>原文稿主笔：<strong className="text-[#d6b27c]">{credit.leadWriter}</strong></span>
                <span>·</span>
                <span>副笔老师：<strong className="text-white">{credit.coWriters.join(' / ')}</strong></span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={credit.douyinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#ededef] px-5 py-2.5 text-sm font-semibold text-[#0b0c0e] transition-colors hover:bg-[#d6b27c]"
              >
                <span>打开阿菲抖音图文原帖</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={credit.bilibiliSpaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#d6b27c] hover:text-[#d6b27c]"
              >
                <span>B站《中文说唱开荒合集》</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* All 6 Verified Direct Episodes */}
        <div className="mt-10">
          <div className="mb-5 flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-white">
              《人物开荒》艾志恒 Asen · 六集 B 站直达索引
            </h3>
            <span className="font-mono-tech text-xs text-[#6e7480]">ALL 6 DIRECT LINKS</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {afeeSeries.map((ep) => (
              <div key={ep.id} className="archive-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span className="font-semibold text-[#d6b27c]">
                      {ep.episodeNumber} · {ep.indexLabel}
                    </span>
                    <span className="text-[#6e7480]">{ep.period}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold leading-snug text-white">{ep.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a6b0]">{ep.focusNote}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onJumpToYear(ep.linkedYears[0])}
                    className="text-[#a1a6b0] transition-colors hover:text-white"
                  >
                    定位 {ep.linkedYears[0]} 年 →
                  </button>
                  <a
                    href={ep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#d6b27c] hover:underline"
                  >
                    <span>B站观看</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Official Channels & Media Interviews */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="border border-white/10 bg-[#121417] p-6">
            <div className="mb-4 font-mono-tech text-xs tracking-wider text-[#d6b27c] uppercase">
              STREAMING · 音乐与官方频道
            </div>
            <div className="divide-y divide-white/8">
              {musicLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#d6b27c]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs text-[#a1a6b0]">{item.description}</p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6e7480] group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div className="border border-white/10 bg-[#121417] p-6">
            <div className="mb-4 font-mono-tech text-xs tracking-wider text-[#d6b27c] uppercase">
              PRESS · 媒体深度报道
            </div>
            <div className="divide-y divide-white/8">
              {interviewLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 py-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-white group-hover:text-[#d6b27c]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs text-[#a1a6b0]">{item.description}</p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6e7480] group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#6e7480]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono-tech text-[#a1a6b0]">
                {credit.seriesName} · {credit.volumeLabel} · Last Updated {credit.lastUpdated}
              </div>
              <p className="mt-1 max-w-2xl">{credit.disclaimer}</p>
            </div>
            <div className="shrink-0 font-mono-tech text-[11px]">
              3D Vinyl Shelf via LeiBox (Filatov Design Deadwax)
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};
