import React from 'react';
import { getNetEaseWebUrl, openInNetEaseApp, parseNetEaseUrl } from '../utils/netease';

interface NetEaseLinkProps {
  url: string;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

/**
 * 智能网易云音乐链接：点击优先唤起桌面端/手机端网易云客户端，未安装时自动回退网页版。
 */
export const NetEaseLink: React.FC<NetEaseLinkProps> = ({ url, className, title, children }) => {
  const parsed = parseNetEaseUrl(url);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!parsed) return;
    // Allow cmd/ctrl-click to open web directly in new tab if user intentionally wants web
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openInNetEaseApp(parsed);
  };

  return (
    <a
      href={parsed ? getNetEaseWebUrl(parsed) : url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      title={title ?? '点击优先唤起网易云音乐客户端 / APP（按住 ⌘ 点击可强制打开网页版）'}
    >
      {children}
    </a>
  );
};
