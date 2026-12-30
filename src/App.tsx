import { useCallback, useEffect, useMemo, useState } from 'react';
import { ASEN_ARCHIVE } from './data/asen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VinylDiscographySection } from './components/VinylDiscographySection';
import { FeatLyricsSection } from './components/FeatLyricsSection';
import { TimelineSection } from './components/TimelineSection';
import { VideoVaultSection } from './components/VideoVaultSection';
import { SymbolsSection } from './components/SymbolsSection';
import { AfeeSourceSection } from './components/AfeeSourceSection';

export default function App() {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('rel-afterrain');
  const [activeYear, setActiveYear] = useState<number>(1996);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const albumsById = useMemo(
    () => new Map(ASEN_ARCHIVE.discography.map((a) => [a.id, a])),
    []
  );

  const afeeById = useMemo(
    () => new Map(ASEN_ARCHIVE.afeeSeries.map((e) => [e.id, e])),
    []
  );

  const latestAlbum = useMemo(
    () => albumsById.get('rel-afterrain') ?? ASEN_ARCHIVE.discography[ASEN_ARCHIVE.discography.length - 1],
    [albumsById]
  );

  const spotlightVideos = useMemo(() => {
    const ids = ['vid-pku', 'vid-ncm-interview', 'vid-shengyin'];
    return ids
      .map((id) => ASEN_ARCHIVE.videos.find((v) => v.id === id))
      .filter((v): v is NonNullable<typeof v> => Boolean(v));
  }, []);

  const handleSelectAlbumAndScroll = useCallback((albumId: string) => {
    setSelectedAlbumId(albumId);
    const el = document.getElementById('discography');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToYear = useCallback((year: number) => {
    setActiveYear(year);
    const el = document.getElementById(`year-${year}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'discography', 'feat-lyrics', 'timeline', 'videos', 'symbols', 'afee-source'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const yearObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const yr = Number(entry.target.id.replace('year-', ''));
            if (!Number.isNaN(yr)) setActiveYear(yr);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0.01 }
    );

    ASEN_ARCHIVE.timeline.forEach((item) => {
      const el = document.getElementById(item.anchorId);
      if (el) yearObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
      yearObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-[#ededef]">
      <Navbar credit={ASEN_ARCHIVE.credit} activeSection={activeSection} />

      <main>
        <HeroSection
          profile={ASEN_ARCHIVE.profile}
          credit={ASEN_ARCHIVE.credit}
          latestAlbum={latestAlbum}
          spotlightVideos={spotlightVideos}
        />

        <VinylDiscographySection
          albums={ASEN_ARCHIVE.discography}
          selectedAlbumId={selectedAlbumId}
          onSelectAlbum={setSelectedAlbumId}
          afeeById={afeeById}
          onJumpToYear={handleJumpToYear}
        />

        <FeatLyricsSection tracks={ASEN_ARCHIVE.featTracks} />

        <TimelineSection
          eras={ASEN_ARCHIVE.eras}
          timeline={ASEN_ARCHIVE.timeline}
          albumsById={albumsById}
          afeeById={afeeById}
          activeYear={activeYear}
          onSelectAlbum={handleSelectAlbumAndScroll}
        />

        <VideoVaultSection videos={ASEN_ARCHIVE.videos} />

        <SymbolsSection symbols={ASEN_ARCHIVE.symbols} />

        <AfeeSourceSection
          credit={ASEN_ARCHIVE.credit}
          afeeSeries={ASEN_ARCHIVE.afeeSeries}
          externalLinks={ASEN_ARCHIVE.externalLinks}
          onJumpToYear={handleJumpToYear}
        />
      </main>
    </div>
  );
}
