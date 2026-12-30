import React from 'react';
import type { PersonalSymbol } from '../types/archive';
import { SymbolIconMap } from './AsenSymbols';

interface SymbolsSectionProps {
  symbols: PersonalSymbol[];
}

export const SymbolsSection: React.FC<SymbolsSectionProps> = ({ symbols }) => {
  return (
    <section id="symbols" className="relative border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#d4a367] uppercase">
              01 · PERSONAL ICONOGRAPHY
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold tracking-tight text-white sm:text-4xl">
              艾志恒的五个个人视觉符号
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9aa7b8]">
            从咸丰高乐山镇的雾气到《NESA》的镜面反写，再到破茧蝴蝶与雨后天光——这些反复出现的意象构成了 Asen 独一无二的音乐世界观。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {symbols.map((sym, idx) => {
            const Icon = SymbolIconMap[sym.key];
            return (
              <article
                key={sym.id}
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#d4a367] transition-colors group-hover:border-[#d4a367]/40 group-hover:bg-[#d4a367]/12">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#647285]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#6ca9bf] uppercase">
                      {sym.enName}
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-[#edf1f5]">{sym.name}</h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#9aa7b8]">{sym.meaning}</p>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/8 pt-3">
                  <div className="font-mono-tech text-[10px] text-[#647285]">{sym.eraTag}</div>
                  <div className="mt-0.5 text-xs font-medium text-[#f2d6b3]">{sym.representativeWork}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
