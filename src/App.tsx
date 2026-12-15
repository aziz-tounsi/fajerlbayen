import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Lang } from './data/schoolData';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ExcellenceStatsSection } from './components/ExcellenceStatsSection';
import { CyclesGridSection } from './components/CyclesGridSection';
import { NewsCarouselSection } from './components/NewsCarouselSection';
import { ExperienceBannerSection } from './components/ExperienceBannerSection';
import { TriptychSection } from './components/TriptychSection';
import { Footer } from './components/Footer';
import { Modals, ModalState } from './components/Modals';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'ar') return 'ar';
    }
    return 'fr';
  });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [headerOverlayOpen, setHeaderOverlayOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const anyFloatingOpen = modal.type !== 'none' || headerOverlayOpen;

  // Sync HTML dir/lang, SEO document title & meta description for bilingual indexing
  useEffect(() => {
    const isAr = lang === 'ar';
    document.documentElement.lang = isAr ? 'ar-TN' : 'fr-TN';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'المدرسة الابتدائية الخاصة فجر البيان بالقيروان | École Primaire Privée Fajr AlBayan'
      : 'École Primaire Privée Fajr AlBayan Kairouan | المدرسة الابتدائية الخاصة فجر البيان';

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        'content',
        isAr
          ? 'المدرسة الابتدائية الخاصة فجر البيان بنهج ابن الجزار، 3100 القيروان، تونس. التعليم الابتدائي من السنة الأولى إلى السادسة بالشراكة مع المعهد الفرنسي بالقيروان ومركز MEDEX — التميّز في خدمة أبنائنا.'
          : "École Primaire Privée Fajr AlBayan à Kairouan (Rue Ibn Al Jazar, 3100). Enseignement primaire de la 1re à la 6e année en partenariat avec l'Alliance Française Kairouan et le centre MEDEX — L'excellence au service de nos enfants."
      );
    }
  }, [lang]);

  // Sync reduced animations mode class
  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add('animations-reduced');
    } else {
      document.documentElement.classList.remove('animations-reduced');
    }
  }, [reducedMotion]);

  // Pause Lenis & lock background page scrolling whenever ANY floating modal/drawer/search is open
  useEffect(() => {
    if (anyFloatingOpen) {
      document.documentElement.classList.add('modal-open');
      lenisRef.current?.stop();
    } else {
      document.documentElement.classList.remove('modal-open');
      lenisRef.current?.start();
    }
  }, [anyFloatingOpen]);

  // Smooth scrolling via Lenis
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    if (anyFloatingOpen) lenis.stop();

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <div className="min-h-screen bg-[#EEF2F6] text-[#22252B] overflow-x-clip">
      <Preloader lang={lang} />

      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'))}
        onOverlayChange={setHeaderOverlayOpen}
        onOpenAbout={() => setModal({ type: 'about' })}
        onOpenPole={(id) => setModal({ type: 'pole', id })}
        onOpenNews={(id) => setModal({ type: 'news', id })}
        onOpenExperience={() => setModal({ type: 'experience' })}
        onOpenEnroll={() => setModal({ type: 'enroll' })}
      />

      <main>
        <HeroSection lang={lang} />

        {/* Overlapping Light Rounded Attachment Sheet */}
        <div className="c-attachment">
          <ExcellenceStatsSection
            lang={lang}
            reducedMotion={reducedMotion}
            onOpenAbout={() => setModal({ type: 'about' })}
          />

          <CyclesGridSection
            lang={lang}
            reducedMotion={reducedMotion}
            onSelectPole={(id) => setModal({ type: 'pole', id })}
          />

          <NewsCarouselSection
            lang={lang}
            reducedMotion={reducedMotion}
            onSelectNews={(id) => setModal({ type: 'news', id })}
          />

          <ExperienceBannerSection
            lang={lang}
            onOpenExperience={() => setModal({ type: 'experience' })}
          />

          <TriptychSection
            lang={lang}
            onOpenEnroll={() => setModal({ type: 'enroll' })}
          />
        </div>
      </main>

      <Footer
        lang={lang}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((p) => !p)}
        onOpenAbout={() => setModal({ type: 'about' })}
        onOpenExperience={() => setModal({ type: 'experience' })}
        onOpenEnroll={() => setModal({ type: 'enroll' })}
      />

      <Modals
        modal={modal}
        lang={lang}
        onClose={() => setModal({ type: 'none' })}
        onSwitchModal={(next) => setModal(next)}
      />
    </div>
  );
}

export default App;
