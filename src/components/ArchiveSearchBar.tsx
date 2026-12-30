import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Disc, Film, Headphones, Search, X } from 'lucide-react';
import type { ArtistArchive } from '../types/archive';
import { openInNetEaseApp, parseNetEaseUrl } from '../utils/netease';

interface ArchiveSearchBarProps {
  archive: ArtistArchive;
  onSelectAlbum: (albumId: string) => void;
  onJumpToYear: (year: number) => void;
}

interface SearchHit {
  id: string;
  kind: '专辑' | 'Feat/歌词' | '编年史' | '演讲/影像' | '阿菲开荒';
  title: string;
  subtitle: string;
  meta: string;
  url?: string;
  isNetEase?: boolean;
  albumId?: string;
  year?: number;
}

const QUICK_QUERIES = [
  '北大演讲',
  '三步上篮',
  'TWH 电台',
  'On The Radar',
  '观照专访',
  '纪录片',
  '土黑娃',
  '小镇三部曲',
  '红宝石',
];

export const ArchiveSearchBar: React.FC<ArchiveSearchBarProps> = ({
  archive,
  onSelectAlbum,
  onJumpToYear,
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const results: SearchHit[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const match = (...fields: (string | number | undefined)[]) => {
      const hay = fields.filter(Boolean).join(' ').toLowerCase();
      return tokens.every((t) => hay.includes(t));
    };

    const hits: SearchHit[] = [];

    // 1. Videos (speeches, radio, documentaries, MVs, memes)
    for (const v of archive.videos) {
      if (match(v.title, v.note, v.badge, v.author, v.year, v.category)) {
        hits.push({
          id: `v-${v.id}`,
          kind: '演讲/影像',
          title: v.title,
          subtitle: v.note,
          meta: `${v.badge} · ${v.year}${v.duration ? ` · ${v.duration}` : ''}`,
          url: v.url,
        });
      }
    }

    // 2. Discography & Tracks
    for (const a of archive.discography) {
      if (match(a.title, a.subtitle, a.coverBadge, a.year, a.tracks.join(' '), a.highlights.join(' '))) {
        hits.push({
          id: `a-${a.id}`,
          kind: '专辑',
          title: `《${a.title}》`,
          subtitle: a.subtitle,
          meta: `${a.releaseDate ?? a.year} · ${a.tracks.length} 首曲目`,
          albumId: a.id,
          url: a.neteaseUrl,
          isNetEase: true,
        });
      }
    }

    // 3. Feat & Lyrics
    for (const f of archive.featTracks) {
      if (match(f.title, f.collaborators, f.iconicLyric, f.context, f.tag, f.year)) {
        hits.push({
          id: `f-${f.id}`,
          kind: 'Feat/歌词',
          title: `《${f.title}》 — ${f.collaborators}`,
          subtitle: f.iconicLyric,
          meta: `${f.year} · ${f.tag}`,
          url: f.neteaseUrl ?? f.bilibiliUrl,
          isNetEase: Boolean(f.neteaseUrl),
        });
      }
    }

    // 4. Timeline Events
    for (const y of archive.timeline) {
      for (const ev of y.events) {
        if (match(y.year, y.chapterLabel, y.location, ev.title, ev.summary, ev.tags.join(' '))) {
          hits.push({
            id: `t-${ev.id}`,
            kind: '编年史',
            title: `${y.year} · ${ev.title}`,
            subtitle: ev.summary,
            meta: `${y.chapterLabel} · ${y.location}`,
            year: y.year,
          });
        }
      }
    }

    // 5. Afee Episodes
    for (const ep of archive.afeeSeries) {
      if (match(ep.title, ep.focusNote, ep.period, ep.indexLabel, '阿菲', '人物开荒')) {
        hits.push({
          id: `e-${ep.id}`,
          kind: '阿菲开荒',
          title: ep.title,
          subtitle: ep.focusNote,
          meta: `${ep.period}${ep.duration ? ` · ${ep.duration}` : ''}`,
          url: ep.url,
        });
      }
    }

    return hits.slice(0, 14);
  }, [archive, query]);

  const handleSelectHit = (hit: SearchHit) => {
    setOpen(false);
    if (hit.albumId) {
      onSelectAlbum(hit.albumId);
      return;
    }
    if (hit.year) {
      onJumpToYear(hit.year);
      return;
    }
    if (hit.url) {
      if (hit.isNetEase) {
        const parsed = parseNetEaseUrl(hit.url);
        if (parsed) {
          openInNetEaseApp(parsed);
          return;
        }
      }
      window.open(hit.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <div className="flex items-center border border-white/15 bg-[#111113] px-4 py-3 transition-colors focus-within:border-[#d4b483]">
        <Search className="h-4 w-4 shrink-0 text-[#9b9a94]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="搜索全站档案：专辑、歌词、北大演讲、TWH电台、三步上篮、纪录片、年份…"
          className="ml-3 w-full bg-transparent text-sm text-[#f0efe9] placeholder-[#5f5e59] outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="ml-2 p-1 text-[#9b9a94] hover:text-white"
            aria-label="清空搜索"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="ml-2 hidden shrink-0 border border-white/12 px-1.5 py-0.5 font-mono-index text-[10px] text-[#5f5e59] sm:inline-block">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Quick Suggested Queries */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px]">
        <span className="font-mono-index text-[#5f5e59]">热搜：</span>
        {QUICK_QUERIES.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setQuery(tag);
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="text-[#9b9a94] underline-offset-4 transition-colors hover:text-[#d4b483] hover:underline"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Live Dropdown Results */}
      {open && query.trim().length > 0 && (
        <div className="absolute inset-x-0 top-[52px] z-50 max-h-[420px] overflow-y-auto border border-white/15 bg-[#111113] shadow-2xl">
          {results.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-[#9b9a94]">
              没有找到与「{query}」直接匹配的条目，试试搜索歌名、年份（如 2022）、电台、演讲或“三步上篮”。
            </div>
          ) : (
            <div className="divide-y divide-white/8">
              <div className="flex items-center justify-between bg-[#0d0d0f] px-4 py-2 font-mono-index text-[10px] text-[#5f5e59]">
                <span>匹配到 {results.length} 条档案</span>
                <span>ESC 关闭</span>
              </div>
              {results.map((hit) => (
                <button
                  key={hit.id}
                  type="button"
                  onClick={() => handleSelectHit(hit)}
                  className="flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 font-mono-index text-[10px]">
                      <span className="text-[#d4b483]">{hit.kind}</span>
                      <span className="text-[#5f5e59]">·</span>
                      <span className="truncate text-[#9b9a94]">{hit.meta}</span>
                    </div>
                    <div className="mt-1 truncate text-sm font-medium text-[#f0efe9]">
                      {hit.title}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-xs text-[#9b9a94]">
                      {hit.subtitle}
                    </div>
                  </div>
                  <span className="mt-1 shrink-0 text-[#5f5e59]">
                    {hit.isNetEase ? (
                      <Headphones className="h-3.5 w-3.5 text-[#d4b483]" />
                    ) : hit.albumId ? (
                      <Disc className="h-3.5 w-3.5" />
                    ) : hit.url ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : (
                      <Film className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
