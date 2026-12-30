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

export const HeroSection: React.FC<HeroSectionProps> = ({
  archive,
  onSelectAlbum,
  onJumpToYear,
}) => {
  const { profile, credit } = archive;

  return (
    <section id="hero" className="border-b border-white/[0.08] pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Editorial Volume Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[11px] tracking-[0.14em] text-[#5f5e59] uppercase">
          <span>
            {credit.seriesName} · <span className="text-[#d4b483]">{credit.volumeLabel}</span>
          </span>
          <span>
            {profile.birthPlace} · {profile.coordinates}
          </span>
        </div>

        {/* Sculptural Display Typography — Serif EN + Clean Light-Weight CN */}
        <div className="mt-8 sm:mt-12">
          <h1 className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-serif-display text-6xl font-normal italic tracking-tight text-[#f0efe9] sm:text-8xl">
              Asen
            </span>
            <span className="text-3xl font-light tracking-[0.12em] text-[#d4b483] sm:text-5xl">
              艾志恒
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] font-light leading-[1.9] text-[#9b9a94] sm:text-base">
            从湖北咸丰高乐山镇出发，历经十年写成中文说唱最具弧光的“小镇叙事”。本站对照阿菲是Afee 54 页《人物开荒》原稿，系统归档
            <span className="text-[#f0efe9]"> {archive.discography.length} 张核心唱片</span>、
            <span className="text-[#f0efe9]">{archive.featTracks.length} 首出圈 Feat 与标志性歌词</span>、
            <span className="text-[#f0efe9]">{archive.videos.length} 条核实演讲/电台/专访/纪录片/Beef 与名场面</span>，以及
            <span className="text-[#f0efe9]">《人物开荒》全六集直达索引</span>。
          </p>
        </div>

        {/* Global Instant Search Bar — Right at the Center of User Intent */}
        <div className="mt-9 max-w-2xl">
          <ArchiveSearchBar
            archive={archive}
            onSelectAlbum={onSelectAlbum}
            onJumpToYear={onJumpToYear}
          />
        </div>

        {/* Minimal Direct Actions & Key Stats */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.08] pt-7">
          <div className="flex flex-wrap items-center gap-4">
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
              浏览唱片柜 ↓
            </a>
            <a
              href="#videos"
              className="text-xs tracking-[0.06em] text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
            >
              演讲与电台影像 ↓
            </a>
          </div>

          <div className="flex items-center gap-6 font-mono-index text-[11px] text-[#5f5e59]">
            <span>
              <strong className="font-normal text-[#f0efe9]">1996—2026</strong> 编年
            </span>
            <span>
              <strong className="font-normal text-[#f0efe9]">9</strong> 唱片
            </span>
            <span>
              <strong className="font-normal text-[#f0efe9]">{archive.videos.length}</strong> 影像
            </span>
            <span>
              <strong className="font-normal text-[#d4b483]">6</strong> 集开荒
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
