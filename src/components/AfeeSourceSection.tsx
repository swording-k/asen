import React from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, Headphones, Layers, PlayCircle, Sparkles } from 'lucide-react';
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
    <section id="afee-source" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Flagship Credit Card for 阿菲是Afee */}
        <div className="relative overflow-hidden rounded-3xl border border-[#d4a367]/35 bg-gradient-to-br from-[#d4a367]/14 via-[#101520]/95 to-[#080b10] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#d4a367]/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a367]/45 bg-[#d4a367]/15 px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-[#f7dfb8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CONTENT ORIGIN · 内容来源与特别致敬</span>
              </div>

              <h2 className="mt-4 font-editorial text-3xl font-bold text-white sm:text-4xl">
                致敬抖音 / B站博主「{credit.creatorName}」《人物开荒》
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#c9d4e3] sm:text-base">
                本站的人物编年骨架与作品目录，源自 <strong className="text-white">{credit.creatorName}</strong> 整理的
                《人物开荒 · 艾志恒 Asen》抖音图文与 B 站六集超长深度视频。我们希望把原本散落在短视频与长视频里的珍贵中文说唱史料，做成可检索、可翻阅、可长期沉淀的互动人物志样板（Vol. 01）。
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#9aa7b8]">
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                  原文稿主笔：<strong className="text-[#f4d7b0]">{credit.leadWriter}</strong>
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
                  副笔老师：<strong className="text-[#edf1f5]">{credit.coWriters.join(' · ')}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={credit.douyinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#edf1f5] px-6 py-3 text-sm font-semibold text-[#07090d] transition hover:bg-[#f4d7b0]"
              >
                <span>打开阿菲抖音图文原帖</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={credit.bilibiliSpaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-6 py-3 text-sm font-medium text-[#edf1f5] transition hover:border-[#d4a367]/50 hover:bg-white/[0.1]"
              >
                <Layers className="h-4 w-4 text-[#d4a367]" />
                <span>访问 B站《中文说唱开荒合集》</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* 6 Verified Direct Bilibili Episodes */}
        <div className="mt-12">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[#d4a367] uppercase">
                05 · ALL 6 EPISODES VERIFIED DIRECT LINKS
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-bold text-white sm:text-3xl">
                《人物开荒》艾志恒 Asen · 六集完整直达索引
              </h3>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {afeeSeries.map((ep) => (
              <div
                key={ep.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold tracking-widest text-[#d4a367]">
                      {ep.episodeNumber} · {ep.indexLabel}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#6ca9bf]">
                      {ep.period}
                    </span>
                  </div>

                  <h4 className="mt-3 text-sm font-bold leading-snug text-[#edf1f5]">
                    {ep.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#9aa7b8]">{ep.focusNote}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/8 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onJumpToYear(ep.linkedYears[0])}
                    className="text-xs text-[#9aa7b8] transition hover:text-[#f4d7b0]"
                  >
                    定位 {ep.linkedYears[0]} 年 →
                  </button>
                  <a
                    href={ep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a367]/35 bg-[#d4a367]/12 px-3 py-1 text-xs font-medium text-[#f4d7b0] transition hover:bg-[#d4a367]/25 hover:text-white"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>B站直达</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Streaming & Media Interviews */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6ca9bf] uppercase font-mono-tech">
              <Headphones className="h-4 w-4" />
              <span>正版流媒体与官方频道</span>
            </div>
            <div className="space-y-3">
              {musicLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 transition hover:border-[#6ca9bf]/40 hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#edf1f5] group-hover:text-[#bae4f2]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs text-[#9aa7b8]">{item.description}</p>
                  </div>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#647285] group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d4a367] uppercase font-mono-tech">
              <BookOpen className="h-4 w-4" />
              <span>媒体深度专访与报道</span>
            </div>
            <div className="space-y-3">
              {interviewLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 transition hover:border-[#d4a367]/40 hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#edf1f5] group-hover:text-[#f4d7b0]">
                      {item.title}
                    </div>
                    <p className="mt-1 text-xs text-[#9aa7b8]">{item.description}</p>
                  </div>
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#647285] group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Footer */}
        <footer className="mt-16 border-t border-white/8 pt-8 text-xs leading-relaxed text-[#647285]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono-tech tracking-wider text-[#9aa7b8]">
                {credit.seriesName} · {credit.volumeLabel}
              </div>
              <p className="mt-1.5 max-w-2xl">{credit.disclaimer}</p>
            </div>
            <div className="shrink-0 font-mono-tech text-[11px] text-[#647285]">
              3D Vinyl Shelf powered by LeiBox (ref: Filatov Design Deadwax)
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};
