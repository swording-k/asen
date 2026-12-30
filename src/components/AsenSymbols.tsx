import React from 'react';

interface SymbolSvgProps {
  className?: string;
}

/** 破茧蝴蝶 — 《Butterflies》/ Small Town Kid 精神意象 */
export const ButterflySymbol: React.FC<SymbolSvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 30C27 18 14 11 9 18C5 23.5 11 33 22 34C13 36 10 45 16 49C22 53 29 44 32 36"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 30C37 18 50 11 55 18C59 23.5 53 33 42 34C51 36 54 45 48 49C42 53 35 44 32 36"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M32 18V48" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M32 19C30 14 27 12 25 11M32 19C34 14 37 12 39 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="20" cy="24" r="2" fill="currentColor" opacity="0.65" />
    <circle cx="44" cy="24" r="2" fill="currentColor" opacity="0.65" />
  </svg>
);

/** ASEN | NESA 镜像徽标 — 《NESA》镜子审视符号 */
export const MirrorNesaSymbol: React.FC<SymbolSvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect x="8" y="10" width="48" height="44" rx="4" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
    <line x1="32" y1="6" x2="32" y2="58" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="M14 40L20 22L26 40M16 35H24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 40L44 22L38 40M48 35H40" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
  </svg>
);

/** 咸丰小镇坐标 — 29°40'N 109°09'E 山雾轮廓与路标 */
export const SmallTownSymbol: React.FC<SymbolSvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M6 46L20 24L31 38L42 19L58 46H6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="42" cy="19" r="3" fill="currentColor" />
    <path d="M12 52H52" stroke="currentColor" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
    <path d="M18 16H28" stroke="currentColor" strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />
  </svg>
);

/** 雨后天光 — 《在雨后醒来》斜雨与破晓日轮 */
export const AfterRainSymbol: React.FC<SymbolSvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M14 42C14 32 22 24 32 24C42 24 50 32 50 42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <line x1="8" y1="42" x2="56" y2="42" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M22 12L18 20M32 9L29 17M44 12L40 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
    <path d="M20 49H44M26 54H38" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />
  </svg>
);

/** DIGI GHETTO 街头图腾 — 六边形地基徽记 */
export const DigiGhettoSymbol: React.FC<SymbolSvgProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <polygon
      points="32,8 52,19 52,45 32,56 12,45 12,19"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <polygon
      points="32,16 45,23.5 45,40.5 32,48 19,40.5 19,23.5"
      stroke="currentColor"
      strokeWidth="1.1"
      opacity="0.45"
    />
    <path d="M24 26H31C35.5 26 38 28.6 38 32C38 35.4 35.5 38 31 38H24V26Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);

export const SymbolIconMap = {
  butterfly: ButterflySymbol,
  mirror: MirrorNesaSymbol,
  smalltown: SmallTownSymbol,
  afterrain: AfterRainSymbol,
  digi: DigiGhettoSymbol,
};
