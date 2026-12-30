export type EraId = 'origins' | 'small-town' | 'mirror-beyond' | 'after-rain';

export type EventCategory = 'bio' | 'collective' | 'album' | 'release' | 'stage' | 'media';

export interface CreditInfo {
  seriesName: string;
  volumeLabel: string;
  creatorName: string;
  douyinUrl: string;
  bilibiliSpaceUrl: string;
  leadWriter: string;
  coWriters: string[];
  disclaimer: string;
}

export interface ArtistProfile {
  stageName: string;
  mirrorName: string;
  chineseName: string;
  heroTitle: string;
  heroSubtitle: string;
  tagline: string;
  birthDate: string;
  birthPlace: string;
  coordinates: string;
  collective: string;
  collectiveMembers: string[];
  nameOrigin: string;
  coreMotif: string;
  signatureQuote: {
    lyric: string;
    track: string;
    context: string;
  };
}

export interface Era {
  id: EraId;
  code: string;
  title: string;
  enTitle: string;
  yearRange: string;
  accentHex: string;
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
  detail?: string;
  tags: string[];
  sourceNote?: string;
  albumRefId?: string;
  videoUrl?: string;
  videoLabel?: string;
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
  fallbackPalette: {
    bg: string;
    accent: string;
    secondary: string;
    text: string;
  };
  spineColor: string;
  vinylColor: string;
  coverBadge: string;
  symbolTag: string;
  highlights: string[];
  tracks: string[];
  afeeEpId: string;
  listenUrl?: string;
  videoUrl?: string;
  videoTitle?: string;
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
  linkKind: 'direct' | 'search';
}

export interface VideoArchiveItem {
  id: string;
  title: string;
  category: 'official_mv' | 'rare_gem' | 'speech_doc' | 'live_collab';
  year: number;
  duration?: string;
  platform: 'Bilibili' | 'Douyin' | 'YouTube';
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
  relatedYear?: number;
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
  afeeSeries: AfeeEpisode[];
  videos: VideoArchiveItem[];
  externalLinks: ExternalLinkItem[];
}
