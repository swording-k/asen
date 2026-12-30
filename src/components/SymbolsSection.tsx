import React from 'react';
import type { PersonalSymbol } from '../types/archive';
import { SymbolIconMap } from './AsenSymbols';

interface SymbolsSectionProps {
  symbols: PersonalSymbol[];
}

export const SymbolsSection: React.FC<SymbolsSectionProps> = ({ symbols }) => {
  return (
    <section id="symbols" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-widest text-[#d6b27c] uppercase">
              05 · PERSONAL MOTIFS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              艾志恒的五个个人视觉符号
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#a1a6b0] sm:text-sm">
            从咸丰高乐山镇到破茧蝴蝶、地基街头、NESA 镜面与雨后天光，五个贯穿十年创作的核心意象。
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {symbols.map((sym, idx) => {
            const Icon = SymbolIconMap[sym.key];
            return (
              <article key={sym.id} className="archive-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-8 w-8 text-[#d6b27c]" />
                    <span className="font-mono-tech text-[11px] text-[#6e7480]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-4 font-mono-tech text-[10px] tracking-wider text-[#6e7480] uppercase">
                    {sym.enName}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-white">{sym.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#a1a6b0]">{sym.meaning}</p>
                </div>

                <div className="mt-4 border-t border-white/8 pt-3">
                  <div className="font-mono-tech text-[10px] text-[#6e7480]">{sym.eraTag}</div>
                  <div className="mt-0.5 text-xs font-medium text-[#d6b27c]">
                    {sym.representativeWork}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
