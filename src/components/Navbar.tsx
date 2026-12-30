import React from 'react';
import { ExternalLink, Disc3, Sparkles } from 'lucide-react';
import type { CreditInfo } from '../types/archive';

interface NavbarProps {
  credit: CreditInfo;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'hero', label: '序幕' },
  { id: 'symbols', label: '个人符号' },
  { id: 'discography', label: '黑胶书架' },
  { id: 'timeline', label: '完整生平' },
  { id: 'videos', label: 'MV与北大演讲' },
  { id: 'afee-source', label: '阿菲开荒' },
];

export const Navbar: React.FC<NavbarProps> = ({ credit, activeSection }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#07090d]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#hero" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4a367]/35 bg-[#d4a367]/10 text-[#d4a367] transition-transform duration-300 group-hover:rotate-45">
            <Disc3 className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#edf1f5]">
              ASEN <span className="text-[#d4a367]/80">/</span> <span className="mirror-word">ASEN</span>
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9aa7b8]">
              {credit.volumeLabel}
            </span>
          </div>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? 'bg-white/10 text-[#f5dec0] ring-1 ring-[#d4a367]/40'
                    : 'text-[#9aa7b8] hover:bg-white/5 hover:text-[#edf1f5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href={credit.douyinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a367]/40 bg-[#d4a367]/12 px-3.5 py-1.5 text-xs font-medium text-[#f4d7b0] transition-all hover:bg-[#d4a367]/22 hover:text-white"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">阿菲抖音原帖</span>
          <span className="sm:hidden">原帖</span>
          <ExternalLink className="h-3 w-3 opacity-80" />
        </a>
      </div>
    </header>
  );
};
