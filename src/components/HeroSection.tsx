import React from 'react';
import { ArrowUpRight, Headphones } from 'lucide-react';
import type { ArtistArchive } from '../types/archive';
import { ArchiveSearchBar } from './ArchiveSearchBar';
import { NetEaseLink } from './NetEaseLink';

interface HeroSectionProps {
  archive: ArtistArchive;
  onSelectAlbum: (albumId: string) => void;
  onJumpToYear: (year: number) => void;
}

const ASEN_OFFICIAL_PORTRAIT =
  'https://p1.music.126.net/alpJxinPEXCuYkeEMnCDWA==/109951172058047957.jpg?param=800y800';

export const HeroSection: React.FC<HeroSectionProps> = ({
  archive,
  onSelectAlbum,
  onJumpToYear,
}) => {
  const { profile, credit } = archive;

  return (
    <section id="hero" className="border-b border-white/[0.08] pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Editorial Volume Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono-index text-[11px] tracking-[0.14em] text-[#5f5e59] uppercase">
          <span>
            {credit.seriesName} · <span className="text-[#d4b483]">{credit.volumeLabel}</span>
          </span>
          <span>
            {profile.birthPlace} · {profile.coordinates}
          </span>
        </div>

        {/* Balanced 2-Column Magazine Cover Hero */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_340px] lg:gap-12">
          {/* Left: Masthead + Lead + Global Search */}
          <div className="min-w-0">
            <div>
              <h1 className="font-serif-display text-6xl leading-[0.95] font-normal italic tracking-tight text-[#f0efe9] sm:text-8xl">
                {profile.stageName}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="font-cn-editorial text-2xl font-semibold tracking-[0.22em] text-[#d4b483] sm:text-3xl">
                  {profile.chineseName}
                </span>
                <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
                <span className="font-mono-index text-[11px] tracking-[0.16em] text-[#9b9a94] uppercase">
                  DIGI GHETTO · 1996—2026
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-[14.5px] font-light leading-[1.9] text-[#9b9a94] sm:text-[15px]">
              从湖北咸丰高乐山镇出发，历经十年写成中文说唱最具弧光的“小镇叙事”。本站对照阿菲是Afee 54 页《人物开荒》原稿，系统归档
              <span className="text-[#f0efe9]"> {archive.discography.length} 张核心唱片</span>、
              <span className="text-[#f0efe9]">{archive.featTracks.length} 首出圈 Feat 与标志性歌词</span>、
              <span className="text-[#f0efe9]">{archive.videos.length} 条核实演讲/电台/专访/纪录片/Beef 与名场面</span>，以及
              <span className="text-[#f0efe9]">《人物开荒》全六集直达索引</span>。
            </p>

            {/* Global Instant Search Bar */}
            <div className="mt-8">
              <ArchiveSearchBar
                archive={archive}
                onSelectAlbum={onSelectAlbum}
                onJumpToYear={onJumpToYear}
              />
            </div>

            {/* Direct Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NetEaseLink
                url={profile.neteaseArtistUrl}
                className="inline-flex items-center gap-2 bg-[#f0efe9] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#0a0a0b] transition-colors hover:bg-[#d4b483]"
              >
                <Headphones className="h-3.5 w-3.5" />
                <span>网易云客户端听歌</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </NetEaseLink>

              <a
                href="#discography"
                className="text-xs tracking-[0.06em] text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
              >
                黑胶唱片柜 ↓
              </a>
              <a
                href="#timeline"
                className="text-xs tracking-[0.06em] text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
              >
                编年史 ↓
              </a>
              <a
                href="#videos"
                className="text-xs tracking-[0.06em] text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
              >
                演讲与电台影像 ↓
              </a>
            </div>
          </div>

          {/* Right: Iconic Editorial Portrait of Asen */}
          <div className="mx-auto w-full max-w-[340px] lg:mx-0">
            <figure className="group relative overflow-hidden border border-white/12 bg-[#111113]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={ASEN_OFFICIAL_PORTRAIT}
                  alt="艾志恒 Asen 官方艺人肖像"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Subtle Editorial Vignette & Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent" />

              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="font-mono-index text-[10px] tracking-[0.18em] text-[#d4b483] uppercase">
                      ARCHIVE PORTRAIT · VOL.01
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#f0efe9]">
                      艾志恒 Asen
                    </div>
                    <div className="mt-0.5 font-mono-index text-[10px] text-[#9b9a94]">
                      {profile.birthDate} · 湖北咸丰
                    </div>
                  </div>
                  <NetEaseLink
                    url={profile.neteaseArtistUrl}
                    className="inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-[#0a0a0b]/70 text-[#f0efe9] backdrop-blur-sm transition-colors hover:border-[#d4b483] hover:text-[#d4b483]"
                    title="在网易云客户端打开艾志恒主页"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                  </NetEaseLink>
                </div>
              </figcaption>
            </figure>

            {/* Compact Archival Stats Under Portrait */}
            <div className="mt-3 grid grid-cols-3 border border-white/[0.08] bg-[#111113] text-center font-mono-index">
              <div className="border-r border-white/[0.08] py-2.5">
                <div className="text-xs text-[#f0efe9]">{archive.discography.length}</div>
                <div className="mt-0.5 text-[10px] text-[#5f5e59]">唱片</div>
              </div>
              <div className="border-r border-white/[0.08] py-2.5">
                <div className="text-xs text-[#f0efe9]">{archive.videos.length}</div>
                <div className="mt-0.5 text-[10px] text-[#5f5e59]">影像</div>
              </div>
              <div className="py-2.5">
                <div className="text-xs text-[#d4b483]">{archive.afeeSeries.length} 集</div>
                <div className="mt-0.5 text-[10px] text-[#5f5e59]">阿菲开荒</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
