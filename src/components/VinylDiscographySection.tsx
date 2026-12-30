import React, { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Headphones, Play } from 'lucide-react';
import { DeadwaxVinylShelf } from './leibox/deadwax-vinyl-shelf/DeadwaxVinylShelf';
import type { DeadwaxRecord } from './leibox/deadwax-vinyl-shelf/DeadwaxVinylShelfEngine';
import type { AfeeEpisode, AlbumRelease } from '../types/archive';
import { resolveAlbumCover } from '../utils/coverArt';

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

  const deadwaxRecords: DeadwaxRecord[] = useMemo(
    () =>
      albums.map((album) => ({
        id: album.id,
        title: album.title,
        artist: album.kind === 'collab' ? `Asen · ${album.coverBadge}` : 'Asen 艾志恒',
        cover: resolveAlbumCover(album),
        color: album.spineColor,
        textColor: '#ededef',
        meta: `${album.releaseDate ?? album.year} · ${album.coverBadge}`,
        price: album.trilogyStep ? `小镇三部曲 #${album.trilogyStep}` : `${album.year}`,
      })),
    [albums]
  );

  // Key fix: pass explicit height matching DeadwaxVinylShelf's internal layout engine
  // and DO NOT clip it with a shorter outer Tailwind height!
  const shelfOptions = useMemo(
    () => ({
      records: deadwaxRecords,
      brand: 'ASEN · DISCOGRAPHY',
      status: '2018 — 2025 · 9 张核心唱片 · 点击书脊抽片 / 右上角切换堆叠视图',
      defaultSelectedId: selectedAlbumId,
      defaultView: 'shelf' as const,
      showPlayer: false,
      height: 640,
      onSelect: (rec: DeadwaxRecord) => {
        onSelectAlbum(rec.id);
      },
    }),
    [deadwaxRecords, selectedAlbumId, onSelectAlbum]
  );

  const matchingAfee = selectedAlbum ? afeeById.get(selectedAlbum.afeeEpId) : undefined;

  return (
    <section id="discography" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
              01 · DISCOGRAPHY · 2018—2025
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              黑胶唱片书架 · 9 张核心专辑与 Mixtape
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#a1a6b0] sm:text-sm">
            全部采用网易云音乐 / Apple Music 原版专辑封面。点击书架中的任意唱片抽出封套，下方同步展示完整曲目与网易云音乐直达收听入口。
          </p>
        </div>

        {/* LeiBox DeadwaxVinylShelf — full unclipped height */}
        <div className="border border-white/12 bg-[#0e1014]">
          <DeadwaxVinylShelf options={shelfOptions} className="w-full" />
        </div>

        {/* Quick Direct Album Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
          {albums.map((album) => {
            const active = album.id === selectedAlbum?.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => onSelectAlbum(album.id)}
                className={`group flex flex-col border p-2 text-left transition-colors ${
                  active
                    ? 'border-[#d6b27c] bg-[#171a1f]'
                    : 'border-white/8 bg-[#121417] hover:border-white/25'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden bg-[#0b0c0e]">
                  <img
                    src={resolveAlbumCover(album)}
                    alt={`${album.title} 封面`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2 truncate text-[11px] font-semibold text-white">
                  {album.title}
                </div>
                <div className="font-mono-tech text-[10px] text-[#6e7480]">{album.year}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Album Dossier */}
        {selectedAlbum && (
          <div className="archive-card mt-6 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
              <div>
                <div className="aspect-square w-full max-w-[220px] overflow-hidden border border-white/12 bg-[#0b0c0e]">
                  <img
                    src={resolveAlbumCover(selectedAlbum)}
                    alt={`${selectedAlbum.title} 封面`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-2 font-mono-tech text-[10px] text-[#6e7480]">
                  {selectedAlbum.coverSourceNote}
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={selectedAlbum.neteaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#ededef] px-4 py-2 text-xs font-semibold text-[#0b0c0e] transition-colors hover:bg-[#d6b27c]"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                    <span>网易云音乐播放</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {selectedAlbum.videoUrl && (
                    <a
                      href={selectedAlbum.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/15 px-4 py-2 text-xs font-medium text-[#ededef] transition-colors hover:border-[#d6b27c] hover:text-[#d6b27c]"
                    >
                      <Play className="h-3 w-3" />
                      <span>{selectedAlbum.videoTitle ?? '观看相关影像'}</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
                    <span className="text-[#d6b27c]">{selectedAlbum.coverBadge}</span>
                    <span className="text-[#6e7480]">·</span>
                    <span className="text-[#a1a6b0]">
                      {selectedAlbum.releaseDate ?? selectedAlbum.year}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    《{selectedAlbum.title}》
                  </h3>
                  <p className="mt-1 text-sm text-[#a1a6b0]">{selectedAlbum.subtitle}</p>

                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#c6cbd4]">
                    {selectedAlbum.highlights.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>

                  {selectedAlbum.tracks.length > 0 && (
                    <div className="mt-6 border-t border-white/8 pt-4">
                      <div className="mb-2.5 font-mono-tech text-[11px] text-[#6e7480] uppercase">
                        TRACKLIST · 代表曲目
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedAlbum.tracks.map((track, idx) => (
                          <span
                            key={track}
                            className="border border-white/10 bg-[#0b0c0e] px-2.5 py-1 text-xs text-[#d8dce3]"
                          >
                            <span className="mr-1.5 font-mono-tech text-[10px] text-[#6e7480]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {track}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/8 pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => onJumpToYear(selectedAlbum.year)}
                    className="inline-flex items-center gap-1 text-[#ededef] transition-colors hover:text-[#d6b27c]"
                  >
                    <span>定位至 {selectedAlbum.year} 年编年史</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {matchingAfee && (
                    <a
                      href={matchingAfee.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#d6b27c] hover:underline"
                    >
                      <span>阿菲《人物开荒》{matchingAfee.indexLabel}（{matchingAfee.period}）</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
