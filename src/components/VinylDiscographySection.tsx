import React, { useMemo } from 'react';
import { Calendar, Disc3, ExternalLink, Headphones, Play, Sparkles, ArrowRight } from 'lucide-react';
import { DeadwaxVinylShelf } from './leibox/deadwax-vinyl-shelf/DeadwaxVinylShelf';
import type { DeadwaxRecord } from './leibox/deadwax-vinyl-shelf/DeadwaxVinylShelfEngine';
import type { AlbumRelease, AfeeEpisode } from '../types/archive';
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
        artist: album.kind === 'collab' ? `Asen 艾志恒 · ${album.coverBadge}` : 'Asen 艾志恒',
        cover: resolveAlbumCover(album),
        color: album.spineColor,
        textColor: '#edf1f5',
        meta: `${album.releaseDate ?? album.year} · ${album.coverBadge}`,
        price: album.trilogyStep ? `小镇三部曲 #${album.trilogyStep}` : `${album.year}`,
      })),
    [albums]
  );

  const shelfOptions = useMemo(
    () => ({
      records: deadwaxRecords,
      brand: 'ASEN · VINYL ARCHIVE',
      status: '2018 — 2025 · 9 RELEASES · 点击抽片 / 切换堆叠',
      defaultSelectedId: selectedAlbumId,
      defaultView: 'shelf' as const,
      showPlayer: false,
      onSelect: (rec: DeadwaxRecord) => {
        onSelectAlbum(rec.id);
      },
    }),
    [deadwaxRecords, selectedAlbumId, onSelectAlbum]
  );

  const matchingAfee = selectedAlbum ? afeeById.get(selectedAlbum.afeeEpId) : undefined;

  return (
    <section id="discography" className="relative border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#d4a367] uppercase">
              02 · INTERACTIVE VINYL ARCHIVE · LEIBOX DEADWAX
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              立体黑胶唱片书架 · 核心作品年表
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa7b8]">
            接入 LeiBox 立体黑胶书架组件：点击任意唱片即可抽出封套与黑胶唱片，支持切换书架/堆叠视角，下方同步展开曲目表与对应《人物开荒》集数。
          </p>
        </div>

        {/* LeiBox DeadwaxVinylShelf Interactive Stage */}
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#0a0d14] shadow-2xl">
          <DeadwaxVinylShelf
            options={shelfOptions}
            className="h-[520px] w-full sm:h-[600px]"
          />
        </div>

        {/* Quick 9-Album Strip for instant direct switching */}
        <div className="mt-5 flex gap-2.5 overflow-x-auto pb-2">
          {albums.map((album) => {
            const active = album.id === selectedAlbum?.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => onSelectAlbum(album.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                  active
                    ? 'border-[#d4a367]/60 bg-[#d4a367]/14 text-white'
                    : 'border-white/8 bg-white/[0.03] text-[#9aa7b8] hover:border-white/20 hover:text-white'
                }`}
              >
                <img
                  src={resolveAlbumCover(album)}
                  alt=""
                  className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/15"
                />
                <div>
                  <div className="text-xs font-semibold leading-tight">{album.title}</div>
                  <div className="font-mono-tech text-[10px] opacity-70">{album.year}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Synced Editorial Dossier for Selected Album */}
        {selectedAlbum && (
          <div className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
              {/* Left Cover */}
              <div className="flex flex-col items-center lg:items-start">
                <div className="aspect-square w-56 overflow-hidden rounded-2xl border border-white/15 shadow-2xl lg:w-full">
                  <img
                    src={resolveAlbumCover(selectedAlbum)}
                    alt={`${selectedAlbum.title} 封面`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex w-full flex-wrap gap-2">
                  {selectedAlbum.listenUrl && (
                    <a
                      href={selectedAlbum.listenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#edf1f5] px-4 py-2 text-xs font-semibold text-[#07090d] transition hover:bg-[#f4d7b0]"
                    >
                      <Headphones className="h-3.5 w-3.5" />
                      <span>收听专辑</span>
                    </a>
                  )}
                  {selectedAlbum.videoUrl && (
                    <a
                      href={selectedAlbum.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#6ca9bf]/40 bg-[#6ca9bf]/12 px-4 py-2 text-xs font-medium text-[#bae4f2] transition hover:bg-[#6ca9bf]/25"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>相关 MV</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-[#d4a367]/40 bg-[#d4a367]/12 px-3 py-0.5 font-mono-tech text-[11px] font-semibold text-[#f3d4aa]">
                      {selectedAlbum.coverBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#9aa7b8]">
                      <Calendar className="h-3.5 w-3.5" />
                      {selectedAlbum.releaseDate ?? `${selectedAlbum.year}`}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#6ca9bf]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {selectedAlbum.symbolTag}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    《{selectedAlbum.title}》
                  </h3>
                  <p className="mt-1 text-sm text-[#c9d4e3]">{selectedAlbum.subtitle}</p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {selectedAlbum.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9aa7b8]">
                        <Disc3 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#d4a367]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tracklist */}
                  {selectedAlbum.tracks.length > 0 && (
                    <div className="mt-6">
                      <div className="mb-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#647285] uppercase">
                        代表曲目 / TRACKLIST
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedAlbum.tracks.map((track, i) => (
                          <span
                            key={track}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#dce4ee]"
                          >
                            <span className="mr-1.5 font-mono-tech text-[10px] text-[#d4a367]">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            {track}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Cross-links to Timeline & Afee */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
                  <button
                    type="button"
                    onClick={() => onJumpToYear(selectedAlbum.year)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#edf1f5] transition hover:border-[#d4a367]/45 hover:text-[#f4d7b0]"
                  >
                    <span>定位至 {selectedAlbum.year} 年生平节点</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {matchingAfee && (
                    <a
                      href={matchingAfee.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a367]/35 bg-[#d4a367]/10 px-4 py-2 text-xs font-medium text-[#f4d7b0] transition hover:bg-[#d4a367]/22"
                    >
                      <span>看阿菲《人物开荒》{matchingAfee.indexLabel}（{matchingAfee.period}）</span>
                      <ExternalLink className="h-3 w-3" />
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
