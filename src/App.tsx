import { useCallback, useEffect, useMemo, useState } from 'react';
import { ASEN_ARCHIVE } from './data/asen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SymbolsSection } from './components/SymbolsSection';
import { VinylDiscographySection } from './components/VinylDiscographySection';
import { TimelineSection } from './components/TimelineSection';
import { VideoVaultSection } from './components/VideoVaultSection';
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

  const featuredAlbums = useMemo(() => {
    const ids = ['rel-afterrain', 'rel-last', 'rel-nesa', 'rel-dbd'];
    return ids
      .map((id) => albumsById.get(id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [albumsById]);

  const pkuVideoUrl = useMemo(
    () => ASEN_ARCHIVE.videos.find((v) => v.id === 'vid-pku')?.url,
    []
  );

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

  // Scroll spy for nav sections & timeline years
  useEffect(() => {
    const sectionIds = ['hero', 'symbols', 'discography', 'timeline', 'videos', 'afee-source'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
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
    <div className="relative min-h-screen bg-[#07090d] text-[#edf1f5]">
      {/* Persistent Atmosphere */}
      <div aria-hidden="true" className="asen-rain-glow pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="asen-grain pointer-events-none fixed inset-0 z-0 opacity-60" />

      <div className="relative z-10">
        <Navbar credit={ASEN_ARCHIVE.credit} activeSection={activeSection} />

        <main>
          <HeroSection
            profile={ASEN_ARCHIVE.profile}
            credit={ASEN_ARCHIVE.credit}
            featuredAlbums={featuredAlbums}
            pkuVideoUrl={pkuVideoUrl}
            onSelectAlbum={handleSelectAlbumAndScroll}
          />

          <SymbolsSection symbols={ASEN_ARCHIVE.symbols} />

          <VinylDiscographySection
            albums={ASEN_ARCHIVE.discography}
            selectedAlbumId={selectedAlbumId}
            onSelectAlbum={setSelectedAlbumId}
            afeeById={afeeById}
            onJumpToYear={handleJumpToYear}
          />

          <TimelineSection
            eras={ASEN_ARCHIVE.eras}
            timeline={ASEN_ARCHIVE.timeline}
            albumsById={albumsById}
            afeeById={afeeById}
            activeYear={activeYear}
            onSelectAlbum={handleSelectAlbumAndScroll}
          />

          <VideoVaultSection videos={ASEN_ARCHIVE.videos} />

          <AfeeSourceSection
            credit={ASEN_ARCHIVE.credit}
            afeeSeries={ASEN_ARCHIVE.afeeSeries}
            externalLinks={ASEN_ARCHIVE.externalLinks}
            onJumpToYear={handleJumpToYear}
          />
        </main>
      </div>
    </div>
  );
}
