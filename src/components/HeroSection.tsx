import React from 'react';
import { ArrowUpRight, Disc, Film, Headphones, Mic2 } from 'lucide-react';
import type { AlbumRelease, ArtistProfile, CreditInfo, VideoArchiveItem } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';

interface HeroSectionProps {
  profile: ArtistProfile;
  credit: CreditInfo;
  latestAlbum: AlbumRelease;
  spotlightVideos: VideoArchiveItem[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  credit,
  latestAlbum,
  spotlightVideos,
}) => {
  return (
    <section id="hero" className="border-b border-white/10 pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Archival Masthead Metadata Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-xs text-[#a1a6b0]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech">
            <span className="text-[#d6b27c]">{credit.seriesName}</span>
            <span>{credit.volumeLabel}</span>
            <span>{profile.birthPlace} · {profile.coordinates}</span>
          </div>
          <div className="font-mono-tech text-[11px] text-[#6e7480]">
            最后更新：{credit.lastUpdated} · 资料源自「{credit.creatorName}」
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          {/* Left: Clean Editorial Biography Lead */}
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {profile.chineseName}{' '}
              <span className="font-semibold text-[#a1a6b0]">{profile.stageName}</span>
            </h1>

            <p className="mt-4 text-lg font-medium text-[#d6b27c] sm:text-xl">
              {profile.heroSubtitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#a1a6b0] sm:text-[15px]">
              {profile.tagline}
            </p>

            {/* Primary Direct Links — NetEase Cloud Music First */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={profile.neteaseArtistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ededef] px-5 py-2.5 text-sm font-semibold text-[#0b0c0e] transition-colors hover:bg-[#d6b27c]"
              >
                <Headphones className="h-4 w-4" />
                <span>网易云音乐听歌主页</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 border border-white/15 bg-[#121417] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35"
              >
                <span>查阅完整编年史</span>
              </a>
              <a
                href={credit.douyinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/10 px-4 py-2.5 text-sm text-[#a1a6b0] transition-colors hover:border-[#d6b27c]/60 hover:text-white"
              >
                <span>阿菲抖音原帖</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Clean Archival Index Table */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono-tech text-[11px] text-[#6e7480]">出生</dt>
                <dd className="mt-1 font-mono-tech text-sm text-white">{profile.birthDate}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#6e7480]">厂牌</dt>
                <dd className="mt-1 text-sm font-semibold text-white">{profile.collective}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#6e7480]">唱片与合作</dt>
                <dd className="mt-1 font-mono-tech text-sm text-white">9 专辑 · 10 Feat</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] text-[#6e7480]">核实影像</dt>
                <dd className="mt-1 font-mono-tech text-sm text-[#d6b27c]">20 条直达 + 6 集开荒</dd>
              </div>
            </dl>
          </div>

          {/* Right: Curated Direct-Access Archive Desk (No fake spinning disc!) */}
          <div className="archive-card p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono-tech text-[11px] tracking-wider text-[#d6b27c] uppercase">
                FEATURED · 必看与最新直达
              </span>
              <span className="font-mono-tech text-[11px] text-[#6e7480]">DIRECT ACCESS</span>
            </div>

            {/* Latest Album Card with Real NetEase Cover -> Directly opens NetEase Cloud Music */}
            <a
              href={latestAlbum.neteaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 border-b border-white/10 pb-4"
            >
              <img
                src={resolveAlbumCover(latestAlbum)}
                alt={`${latestAlbum.title} 官方封面`}
                className="h-20 w-20 shrink-0 object-cover ring-1 ring-white/15"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#d6b27c]">
                  <Disc className="h-3 w-3" />
                  <span>{latestAlbum.coverBadge} · 网易云音乐</span>
                </div>
                <div className="mt-1 text-base font-bold text-white group-hover:text-[#d6b27c]">
                  《{latestAlbum.title}》
                </div>
                <div className="mt-0.5 truncate text-xs text-[#a1a6b0]">
                  点击直达网易云音乐完整收听 →
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6e7480] group-hover:text-white" />
            </a>

            {/* 3 High-Value Direct Watch Items: PKU Speech, NCM Exclusive Interview, Shengyin Documentary */}
            <div className="mt-3 divide-y divide-white/8">
              {spotlightVideos.slice(0, 3).map((vid) => (
                <a
                  key={vid.id}
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-3 py-3 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#6e7480]">
                      {vid.category === 'speech_interview' ? (
                        <Mic2 className="h-3 w-3 text-[#d6b27c]" />
                      ) : (
                        <Film className="h-3 w-3 text-[#d6b27c]" />
                      )}
                      <span>{vid.badge}</span>
                      {vid.duration && <span>· {vid.duration}</span>}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#ededef] group-hover:text-[#d6b27c]">
                      {vid.title}
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#6e7480] group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
