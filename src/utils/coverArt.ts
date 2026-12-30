import type { AlbumRelease } from '../types/archive';

/**
 * 为暂无公开流媒体照片封面的早期地下 Mixtape 生成实体唱片质感 SVG Data URI，
 * 确保在 LeiBox DeadwaxVinylShelf 3D 书架与详情面板中都有高质量视觉封面。
 */
export function resolveAlbumCover(album: AlbumRelease): string {
  if (album.coverUrl) {
    return album.coverUrl;
  }

  const { bg, accent, secondary, text } = album.fallbackPalette;
  const safeTitle = album.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeSub = album.subtitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeBadge = album.coverBadge.replace(/&/g, '&amp;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="55%" stop-color="${secondary}"/>
      <stop offset="100%" stop-color="#07090d"/>
    </linearGradient>
    <radialGradient id="r" cx="72%" cy="28%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <rect width="600" height="600" fill="url(#r)"/>
  <rect x="28" y="28" width="544" height="544" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="1.5"/>
  <circle cx="300" cy="300" r="168" fill="none" stroke="${text}" stroke-opacity="0.14" stroke-width="1.2"/>
  <circle cx="300" cy="300" r="118" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="6 8"/>
  <line x1="28" y1="432" x2="572" y2="432" stroke="${text}" stroke-opacity="0.16" stroke-width="1"/>
  <text x="54" y="84" fill="${accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" letter-spacing="4">${safeBadge}</text>
  <text x="546" y="84" text-anchor="end" fill="${text}" fill-opacity="0.6" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20">${album.year}</text>
  <text x="300" y="292" text-anchor="middle" fill="${text}" font-family="Georgia, serif" font-size="44" font-weight="700" letter-spacing="2">${safeTitle}</text>
  <text x="300" y="340" text-anchor="middle" fill="${accent}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="20" letter-spacing="3">ASEN 艾志恒</text>
  <text x="54" y="490" fill="${text}" fill-opacity="0.72" font-family="ui-sans-serif, system-ui, sans-serif" font-size="20">${safeSub}</text>
  <text x="54" y="534" fill="${text}" fill-opacity="0.42" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="16" letter-spacing="2">ARCHIVE EDITION · XIANFENG → CHONGQING</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
