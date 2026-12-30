export interface SiteVisitStats {
  pv: number;
  uv: number;
  todayDau: number;
  todayPv: number;
}

const VID_STORAGE_KEY = 'asen_archive_vid_v1';

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const fresh =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(VID_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return `sess_${Date.now().toString(36)}`;
  }
}

/**
 * 向自有 Vercel + Upstash KV 统计接口（api.killian.com.cn/api/visit?site=asen）
 * 上报一次访问，记录总 PV、累计去重 UV 及按北京时间统计的每日 DAU。
 */
export async function recordAsenVisit(): Promise<SiteVisitStats | null> {
  // Skip counting on localhost dev previews so stats stay clean for production
  const host = window.location.hostname;
  const isLocal = host === '127.0.0.1' || host === 'localhost';
  const vid = getOrCreateVisitorId();
  const url = `https://api.killian.com.cn/api/visit?site=asen&vid=${encodeURIComponent(vid)}${isLocal ? '&stats=1' : ''}`;

  try {
    const resp = await fetch(url, { method: 'GET', mode: 'cors', cache: 'no-store' });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !data.persisted) return null;
    return {
      pv: Number(data.pv) || 0,
      uv: Number(data.uv) || 0,
      todayDau: Number(data.todayDau) || 0,
      todayPv: Number(data.todayPv) || 0,
    };
  } catch {
    return null;
  }
}
