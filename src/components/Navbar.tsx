import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CreditInfo } from '../types/archive';

interface NavbarProps {
  credit: CreditInfo;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'discography', label: '黑胶唱片架' },
  { id: 'feat-lyrics', label: 'Feat 与歌词' },
  { id: 'timeline', label: '1996–2026 编年史' },
  { id: 'videos', label: '演讲·专访·纪录片' },
  { id: 'symbols', label: '个人符号' },
  { id: 'afee-source', label: '阿菲开荒原帖' },
];

export const Navbar: React.FC<NavbarProps> = ({ credit, activeSection }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0c0e]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#hero" className="flex items-baseline gap-2.5">
          <span className="text-sm font-bold tracking-tight text-white">ASEN 艾志恒</span>
          <span className="hidden font-mono-tech text-[11px] text-[#6e7480] sm:inline">
            / {credit.volumeLabel}
          </span>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-[#a1a6b0] hover:bg-white/[0.04] hover:text-white'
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
          className="inline-flex items-center gap-1 border border-white/15 px-3 py-1 text-xs font-medium text-[#ededef] transition-colors hover:border-[#d6b27c] hover:text-[#d6b27c]"
        >
          <span>阿菲抖音原帖</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
};
