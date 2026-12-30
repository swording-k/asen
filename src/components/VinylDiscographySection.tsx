import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Headphones, Play } from 'lucide-react';
import type { AfeeEpisode, AlbumRelease } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';
import { NetEaseLink } from './NetEaseLink';

interface VinylDiscographySectionProps {
  albums: AlbumRelease[];
  selectedAlbumId: string;
  onSelectAlbum: (albumId: string) => void;
  afeeById: Map<string, AfeeEpisode>;
  onJumpToYear: (year: number) => void;
}

export const VinylDiscographySection: React.FC<VinylDiscographySectionProps> = ({
  albums,
  selectedAlbumId,
  onSelectAlbum,
  afeeById,
  onJumpToYear,
}) => {
  const selectedAlbum = useMemo(
    () => albums.find((a) => a.id === selectedAlbumId) ?? albums[albums.length - 1],
    [albums, selectedAlbumId]
  );

  const matchingAfee = selectedAlbum ? afeeById.get(selectedAlbum.afeeEpId) : undefined;

  return (
    <section id="discography" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-index text-[11px] tracking-[0.18em] text-[#d4b483] uppercase">
              01 / DISCOGRAPHY · 2018—2025
            </p>
            <h2 className="mt-2 flex items-baseline gap-3">
              <span className="font-serif-display text-4xl font-normal italic text-[#f0efe9] sm:text-5xl">
                Records
              </span>
              <span className="text-lg font-light tracking-[0.08em] text-[#9b9a94]">
                黑胶唱片柜
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#5f5e59]">
            点击任意原版唱片封套，丝滑抽出黑胶并查看完整曲目；播放按钮默认直连本机网易云音乐客户端 / 手机 APP。
          </p>
        </div>

        {/* Bespoke Silky Dark Vinyl Showcase Stage */}
        {selectedAlbum && (
          <div className="relative overflow-hidden border border-white/[0.08] bg-[#101012] p-6 sm:p-10">
            {/* Subtle Album-Adaptive Ambient Light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-20 blur-[100px] transition-colors duration-700"
              style={{ backgroundColor: selectedAlbum.fallbackPalette.accent }}
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[340px_1fr]">
              {/* Left: Tactile Album Sleeve + Smoothly Sliding Vinyl Disc */}
              <div className="mx-auto flex w-full max-w-[320px] items-center justify-start py-2">
                <div className="relative h-56 w-56 shrink-0 sm:h-64 sm:w-64">
                  {/* Sliding Vinyl Disc */}
                  <div
                    key={`disc-${selectedAlbum.id}`}
                    className="vinyl-disc-surface absolute top-2 -right-14 h-52 w-52 rounded-full transition-transform duration-700 ease-out sm:top-2 sm:-right-16 sm:h-60 sm:w-60"
                  >
                    <div className="vinyl-spinning relative flex h-full w-full items-center justify-center rounded-full">
                      <div className="vinyl-disc-sheen pointer-events-none absolute inset-0 rounded-full" />
                      {/* Vinyl Center Label */}
                      <div
                        className="relative flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/15 text-center shadow-inner"
                        style={{ backgroundColor: selectedAlbum.spineColor }}
                      >
                        <span className="font-serif-display text-xs italic text-white">Asen</span>
                        <span className="font-mono-index text-[9px] text-white/75">
                          {selectedAlbum.year}
                        </span>
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0a0a0b]" />
                      </div>
                    </div>
                  </div>

                  {/* Crisp Real Album Sleeve */}
                  <div className="relative z-10 h-full w-full overflow-hidden border border-white/15 bg-[#0a0a0b] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                    <img
                      key={`cover-${selectedAlbum.id}`}
                      src={resolveAlbumCover(selectedAlbum)}
                      alt={`${selectedAlbum.title} 原版封面`}
                      className="h-full w-full object-cover transition-opacity duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Clean Editorial Album Dossier */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3 font-mono-index text-[11px] tracking-[0.12em]">
                  <span className="text-[#d4b483]">{selectedAlbum.coverBadge}</span>
                  <span className="text-[#5f5e59]">/</span>
                  <span className="text-[#9b9a94]">
                    {selectedAlbum.releaseDate ?? selectedAlbum.year}
                  </span>
                  <span className="text-[#5f5e59]">·</span>
                  <span className="text-[#5f5e59]">{selectedAlbum.coverSourceNote}</span>
                </div>

                <h3 className="mt-3 text-2xl font-medium tracking-tight text-[#f0efe9] sm:text-3xl">
                  《{selectedAlbum.title}》
                </h3>
                <p className="mt-1.5 text-sm font-light text-[#9b9a94]">{selectedAlbum.subtitle}</p>

                <ul className="mt-5 space-y-1.5 text-sm font-light leading-relaxed text-[#c6c5be]">
                  {selectedAlbum.highlights.map((h, i) => (
                    <li key={i}>— {h}</li>
                  ))}
                </ul>

                {/* Clean Inline Tracklist */}
                {selectedAlbum.tracks.length > 0 && (
                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <div className="mb-2 font-mono-index text-[10px] tracking-[0.16em] text-[#5f5e59] uppercase">
                      TRACKS
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#c6c5be]">
                      {selectedAlbum.tracks.map((track, idx) => (
                        <span key={track}>
                          <span className="mr-1 font-mono-index text-[10px] text-[#5f5e59]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {track}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions: NetEase App Deep Link Primary */}
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5 text-xs">
                  <NetEaseLink
                    url={selectedAlbum.neteaseUrl}
                    className="inline-flex items-center gap-2 bg-[#f0efe9] px-4 py-2 font-medium text-[#0a0a0b] transition-colors hover:bg-[#d4b483]"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                    <span>网易云客户端播放</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </NetEaseLink>

                  {selectedAlbum.videoUrl && (
                    <a
                      href={selectedAlbum.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2 text-[#f0efe9] transition-colors hover:border-[#d4b483] hover:text-[#d4b483]"
                    >
                      <Play className="h-3 w-3" />
                      <span>{selectedAlbum.videoTitle ?? '相关影像'}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onJumpToYear(selectedAlbum.year)}
                    className="inline-flex items-center gap-1 text-[#9b9a94] transition-colors hover:text-[#f0efe9]"
                  >
                    <span>{selectedAlbum.year} 年生平</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {matchingAfee && (
                    <a
                      href={matchingAfee.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#d4b483] hover:underline"
                    >
                      <span>阿菲 {matchingAfee.episodeNumber}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Silky Horizontal 9-Record Crate Selector */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {albums.map((album) => {
            const active = album.id === selectedAlbum?.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => onSelectAlbum(album.id)}
                className={`group flex flex-col text-left transition-transform duration-300 ease-out ${
                  active ? '-translate-y-2' : 'hover:-translate-y-1.5'
                }`}
              >
                <div
                  className={`aspect-square w-full overflow-hidden border bg-[#111113] transition-all duration-300 ${
                    active
                      ? 'border-[#d4b483] shadow-[0_12px_28px_rgba(0,0,0,0.65)]'
                      : 'border-white/10 opacity-70 group-hover:border-white/30 group-hover:opacity-100'
                  }`}
                >
                  <img
                    src={resolveAlbumCover(album)}
                    alt={`${album.title} 封面`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className={`mt-2 truncate text-[11px] transition-colors ${
                    active ? 'font-medium text-[#d4b483]' : 'text-[#9b9a94] group-hover:text-[#f0efe9]'
                  }`}
                >
                  {album.title}
                </div>
                <div className="font-mono-index text-[10px] text-[#5f5e59]">{album.year}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
