import React from 'react';
import { ArrowDownRight, Disc3, ExternalLink, MapPin, Mic2, Play, Sparkles } from 'lucide-react';
import type { AlbumRelease, ArtistProfile, CreditInfo } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';
import { ButterflySymbol, SmallTownSymbol } from './AsenSymbols';

interface HeroSectionProps {
  profile: ArtistProfile;
  credit: CreditInfo;
  featuredAlbums: AlbumRelease[];
  pkuVideoUrl?: string;
  onSelectAlbum: (albumId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  credit,
  featuredAlbums,
  pkuVideoUrl,
  onSelectAlbum,
}) => {
  const primaryCover = featuredAlbums[0];
  const secondaryCovers = featuredAlbums.slice(1, 4);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/8 pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      {/* Subtle large background mirrored watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[22vw] leading-none font-extrabold tracking-tighter text-white/[0.025]"
      >
        NESA
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Source Attribution Eyebrow */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <a
            href="#afee-source"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4a367]/35 bg-[#d4a367]/10 px-4 py-1.5 text-xs font-medium text-[#f1d4ad] transition hover:bg-[#d4a367]/18"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#d4a367]" />
            <span>{credit.seriesName} · {credit.volumeLabel}</span>
          </a>
          <a
            href={credit.douyinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#9aa7b8] transition hover:border-white/20 hover:text-white"
          >
            <span>内容源自抖音博主「{credit.creatorName}」</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Monumental Editorial Copy */}
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-xs tracking-[0.22em] text-[#6ca9bf] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              <span>{profile.birthPlace}</span>
              <span className="text-white/25">·</span>
              <span>{profile.coordinates}</span>
            </div>

            <h1 className="font-display text-5xl leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {profile.stageName}{' '}
              <span className="font-editorial font-normal text-[#f2d6b3]">{profile.chineseName}</span>
            </h1>

            <p className="mt-4 font-editorial text-2xl tracking-wide text-[#c9d4e3] sm:text-3xl">
              {profile.heroSubtitle}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#9aa7b8] sm:text-base">
              {profile.tagline}
            </p>

            {/* Signature Lyric & PKU Callout */}
            <div className="mt-7 rounded-2xl border border-[#d4a367]/25 bg-gradient-to-r from-[#d4a367]/10 via-[#111620]/90 to-transparent p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-editorial text-lg text-[#f7e7cf] sm:text-xl">
                    “{profile.signatureQuote.lyric}”
                  </p>
                  <p className="mt-1.5 text-xs text-[#9aa7b8]">
                    —— 《{profile.signatureQuote.track}》 · {profile.signatureQuote.context}
                  </p>
                </div>
                {pkuVideoUrl && (
                  <a
                    href={pkuVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#6ca9bf]/40 bg-[#6ca9bf]/12 px-3.5 py-1.5 text-xs font-medium text-[#bae4f2] transition hover:bg-[#6ca9bf]/24 hover:text-white"
                  >
                    <Mic2 className="h-3.5 w-3.5" />
                    <span>观看北大演讲完整版</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#discography"
                className="inline-flex items-center gap-2 rounded-full bg-[#edf1f5] px-6 py-3 text-sm font-semibold text-[#07090d] transition hover:bg-[#f4d7b0]"
              >
                <Disc3 className="h-4 w-4" />
                <span>翻阅 3D 黑胶唱片书架</span>
              </a>
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#edf1f5] transition hover:border-[#d4a367]/45 hover:bg-white/[0.08]"
              >
                <span>进入 1996–2026 编年史</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>

            {/* Compact Fact Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/8 pt-6 sm:grid-cols-4">
              <div>
                <div className="font-mono-tech text-[11px] tracking-widest text-[#647285] uppercase">出生日期</div>
                <div className="mt-1 font-mono-tech text-sm font-medium text-[#edf1f5]">{profile.birthDate}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[11px] tracking-widest text-[#647285] uppercase">所属厂牌</div>
                <div className="mt-1 font-display text-sm font-bold text-[#d4a367]">{profile.collective}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[11px] tracking-widest text-[#647285] uppercase">核心母题</div>
                <div className="mt-1 text-sm font-medium text-[#edf1f5]">{profile.coreMotif}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[11px] tracking-widest text-[#647285] uppercase">档案规模</div>
                <div className="mt-1 font-mono-tech text-sm font-medium text-[#6ca9bf]">9 专辑 · 6 集 · 13 影像</div>
              </div>
            </div>
          </div>

          {/* Right: Layered Real Album Covers + Vinyl & Personal Symbols */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="glass-panel relative rounded-3xl p-5 sm:p-6">
              {/* Top Coordinates & Symbol Stamp */}
              <div className="mb-4 flex items-center justify-between text-[11px] font-mono-tech text-[#9aa7b8]">
                <span className="inline-flex items-center gap-1.5">
                  <SmallTownSymbol className="h-4 w-4 text-[#d4a367]" />
                  <span>XIANFENG → WORLD</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#6ca9bf]">
                  <ButterflySymbol className="h-4 w-4" />
                  <span>OFFICIAL ARTWORK</span>
                </span>
              </div>

              {/* Main Featured Vinyl + Sleeve */}
              {primaryCover && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectAlbum(primaryCover.id)}
                  onKeyDown={(e) => e.key === 'Enter' && onSelectAlbum(primaryCover.id)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-[#0a0d14] p-4 transition hover:border-[#d4a367]/45"
                >
                  <div className="relative flex items-center">
                    {/* Album Cover */}
                    <div className="relative z-10 aspect-square w-[70%] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/15">
                      <img
                        src={resolveAlbumCover(primaryCover)}
                        alt={`${primaryCover.title} 专辑封面`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3">
                        <span className="inline-block rounded bg-[#d4a367]/90 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#07090d]">
                          {primaryCover.coverBadge}
                        </span>
                        <div className="mt-1 font-display text-lg font-bold text-white">
                          《{primaryCover.title}》
                        </div>
                      </div>
                    </div>

                    {/* Peeking Spinning Vinyl */}
                    <div className="relative -ml-14 aspect-square w-[54%] shrink-0 rounded-full border border-white/15 bg-[radial-gradient(circle_at_center,#1b2230_0%,#090b10_32%,#151b26_33%,#0a0d13_56%,#161d29_57%,#090c11_100%)] shadow-2xl transition-transform duration-500 group-hover:translate-x-3">
                      <div className="animate-vinyl-slow flex h-full w-full items-center justify-center rounded-full">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d4a367]/50 bg-[#121822] text-center">
                          <span className="font-mono-tech text-[9px] font-semibold tracking-widest text-[#d4a367]">
                            ASEN
                            <br />
                            {primaryCover.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Secondary Real Album Covers Strip */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {secondaryCovers.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => onSelectAlbum(album.id)}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0f17] text-left transition hover:border-[#d4a367]/50"
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <img
                        src={resolveAlbumCover(album)}
                        alt={`${album.title} 封面`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
                      />
                    </div>
                    <div className="p-2">
                      <div className="truncate text-xs font-semibold text-[#edf1f5]">{album.title}</div>
                      <div className="font-mono-tech text-[10px] text-[#9aa7b8]">{album.year}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Bottom quick hint */}
              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#9aa7b8]">
                <span>点击任意封面，在下方 3D 唱片书架抽出黑胶</span>
                <a href="#videos" className="inline-flex items-center gap-1 text-[#d4a367] hover:underline">
                  <Play className="h-3 w-3" />
                  <span>影像库</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
