import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CreditInfo } from '../types/archive';

interface NavbarProps {
  credit: CreditInfo;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'discography', label: '唱片柜' },
  { id: 'feat-lyrics', label: 'Feat 歌词' },
  { id: 'timeline', label: '编年史' },
  { id: 'videos', label: '演讲·电台·影像' },
  { id: 'afee-source', label: '阿菲开荒' },
];

export const Navbar: React.FC<NavbarProps> = ({ credit, activeSection }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0a0a0b]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#hero" className="flex items-baseline gap-2.5">
          <span className="font-serif-display text-xl italic tracking-normal text-[#f0efe9]">
            Asen
          </span>
          <span className="text-xs font-normal tracking-[0.14em] text-[#9b9a94]">艾志恒档案</span>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-xs tracking-[0.06em] transition-colors ${
                  active ? 'text-[#d4b483]' : 'text-[#9b9a94] hover:text-[#f0efe9]'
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
          className="inline-flex items-center gap-1 text-xs tracking-[0.04em] text-[#d4b483] transition-opacity hover:opacity-80"
        >
          <span>阿菲抖音原帖</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
};
