export type NetEaseTargetType = 'song' | 'album' | 'artist';

export interface NetEaseTarget {
  type: NetEaseTargetType;
  id: string;
}

export function getNetEaseWebUrl(target: NetEaseTarget): string {
  return `https://music.163.com/#/${target.type}?id=${target.id}`;
}

export function getNetEaseAppUrl(target: NetEaseTarget): string {
  return `orpheus://${target.type}/${target.id}`;
}

/**
 * 解析标准网易云链接（如 https://music.163.com/#/album?id=287974232）
 */
export function parseNetEaseUrl(url: string): NetEaseTarget | null {
  const m = url.match(/music\.163\.com\/#?\/?(song|album|artist)\?id=(\d+)/);
  if (!m) return null;
  return { type: m[1] as NetEaseTargetType, id: m[2] };
}

/**
 * 优先尝试通过 orpheus:// 唤醒本机网易云桌面客户端或手机网易云 APP；
 * 若 900ms 内页面未失焦（未安装客户端），自动回退打开网易云网页版。
 */
export function openInNetEaseApp(target: NetEaseTarget): void {
  const appUrl = getNetEaseAppUrl(target);
  const webUrl = getNetEaseWebUrl(target);

  let appOpened = false;
  const onBlur = () => {
    appOpened = true;
    cleanup();
  };
  const onVisibilityChange = () => {
    if (document.hidden) {
      appOpened = true;
      cleanup();
    }
  };
  const cleanup = () => {
    window.removeEventListener('blur', onBlur);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };

  window.addEventListener('blur', onBlur);
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Trigger native client / mobile app URL scheme
  const link = document.createElement('a');
  link.href = appUrl;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Fallback to web version if client didn't intercept within 900ms
  window.setTimeout(() => {
    cleanup();
    if (!appOpened) {
      window.open(webUrl, '_blank', 'noopener,noreferrer');
    }
  }, 900);
}
