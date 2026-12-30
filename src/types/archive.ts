export type EraId = 'origins' | 'small-town' | 'mirror-beyond' | 'after-rain';

export type EventCategory = 'bio' | 'collective' | 'album' | 'release' | 'stage' | 'media';

export interface RelatedLink {
  label: string;
  url: string;
  platform: '网易云音乐' | 'B站' | '抖音' | '媒体报道' | 'QQ音乐';
}

export interface CreditInfo {
  seriesName: string;
  volumeLabel: string;
  creatorName: string;
  douyinUrl: string;
  bilibiliSpaceUrl: string;
  leadWriter: string;
  coWriters: string[];
  lastUpdated: string;
  disclaimer: string;
}

export interface ArtistProfile {
  stageName: string;
  mirrorName: string;
  chineseName: string;
  heroSubtitle: string;
  tagline: string;
  birthDate: string;
  birthPlace: string;
  coordinates: string;
  collective: string;
  collectiveMembers: string[];
  neteaseArtistUrl: string;
  qqMusicArtistUrl: string;
  appleMusicArtistUrl: string;
  bilibiliOfficialUrl: string;
}

export interface Era {
  id: EraId;
  code: string;
  title: string;
  yearRange: string;
  summary: string;
  firstYear: number;
}

export interface TimelineEvent {
  id: string;
  category: EventCategory;
  isAlbumHighlight?: boolean;
  isMilestone?: boolean;
  dateLabel?: string;
  title: string;
  summary: string;
  tags: string[];
  albumRefId?: string;
  links?: RelatedLink[];
}

export interface TimelineYear {
  year: number;
  anchorId: string;
  eraId: EraId;
  chapterLabel: string;
  location: string;
  hasAlbumMilestone?: boolean;
  afeeEpisodeIds: string[];
  events: TimelineEvent[];
}

export interface AlbumRelease {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  releaseDate?: string;
  kind: 'studio_album' | 'mixtape' | 'collab';
  trilogyStep?: 1 | 2 | 3;
  coverUrl?: string;
  coverSourceNote: string;
  fallbackPalette: {
    bg: string;
    accent: string;
    secondary: string;
    text: string;
  };
  spineColor: string;
  coverBadge: string;
  highlights: string[];
  tracks: string[];
  afeeEpId: string;
  neteaseUrl: string;
  qqMusicUrl?: string;
  videoUrl?: string;
  videoTitle?: string;
}

export interface FeatTrackItem {
  id: string;
  title: string;
  collaborators: string;
  year: number;
  iconicLyric: string;
  context: string;
  neteaseUrl?: string;
  bilibiliUrl?: string;
  tag: string;
}

export interface AfeeEpisode {
  id: string;
  indexLabel: string;
  episodeNumber: string;
  title: string;
  period: string;
  duration?: string;
  focusNote: string;
  linkedYears: number[];
  url: string;
}

export interface VideoArchiveItem {
  id: string;
  title: string;
  category: 'speech_interview' | 'documentary' | 'official_mv' | 'rare_live';
  year: number;
  duration?: string;
  platform: 'Bilibili' | '网易云音乐' | '媒体文章';
  author: string;
  note: string;
  url: string;
  badge: string;
}

export interface ExternalLinkItem {
  id: string;
  group: 'music' | 'interview' | 'source';
  title: string;
  platform: string;
  url: string;
  description: string;
}

export interface PersonalSymbol {
  id: string;
  key: 'butterfly' | 'mirror' | 'smalltown' | 'afterrain' | 'digi';
  name: string;
  enName: string;
  eraTag: string;
  meaning: string;
  representativeWork: string;
}

export interface ArtistArchive {
  credit: CreditInfo;
  profile: ArtistProfile;
  symbols: PersonalSymbol[];
  eras: Era[];
  timeline: TimelineYear[];
  discography: AlbumRelease[];
  featTracks: FeatTrackItem[];
  afeeSeries: AfeeEpisode[];
  videos: VideoArchiveItem[];
  externalLinks: ExternalLinkItem[];
}
