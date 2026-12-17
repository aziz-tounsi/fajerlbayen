import React, { useEffect, useState } from 'react';
import { Lang, UI_COPY } from '../data/schoolData';
import { PillButton } from './Buttons';
import { useInView } from '../hooks/useInView';

interface ExperienceBannerSectionProps {
  lang: Lang;
  onOpenExperience: () => void;
}

export const ExperienceBannerSection: React.FC<
  ExperienceBannerSectionProps
> = ({ lang, onOpenExperience }) => {
  const t = UI_COPY[lang];
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))
      );
      setTilt((0.5 - progress) * 4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref]);

  return (
    <section
      id="experience-section"
      ref={ref}
      className="py-4 sm:py-8 px-2 sm:px-3"
      style={{ perspective: '1200px' }}
    >
      <div
        className="c-standout-centered shadow-[0_24px_70px_rgba(24,26,30,0.18)] transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt}deg)`,
        }}
      >
        {/* Background Campus Building Photo with continuous Ken Burns breathing motion */}
        <img
          src="/images/campus-banner.jpg"
          alt="Façade de l'École Primaire Privée Fajr AlBayan à la Rue Ibn Al Jazar, Kairouan"
          className="absolute inset-0 w-full h-full object-cover z-1 animate-ken-burns"
          style={{ objectPosition: 'center 42%' }}
        />

        {/* Golden Dawn Shimmer Beam sweeping gently across the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-2 bg-gradient-to-r from-transparent via-[#FFE4A0]/35 to-transparent animate-dawn-shimmer"
        />

        <div className="relative z-3 max-w-4xl mx-auto flex flex-col items-center gap-4 sm:gap-7">
          <span
            className={`inline-flex items-center px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white reveal-up ${
              inView ? 'is-visible' : ''
            }`}
          >
            {lang === 'fr'
              ? 'Rue Ibn Al Jazar · Kairouan'
              : 'نهج ابن الجزار · القيروان'}
          </span>

          <h2
            style={{ transitionDelay: '90ms' }}
            className={`heading-xl text-white text-balance reveal-up ${
              inView ? 'is-visible' : ''
            }`}
          >
            {t.bannerSection.title}
          </h2>

          <p
            style={{ transitionDelay: '180ms' }}
            className={`text-sm sm:text-lg text-white/90 max-w-xl leading-relaxed font-medium text-balance reveal-up ${
              inView ? 'is-visible' : ''
            }`}
          >
            {t.bannerSection.subtitle}
          </p>

          <div
            style={{ transitionDelay: '270ms' }}
            className={`mt-1 sm:mt-2 reveal-up ${inView ? 'is-visible' : ''}`}
          >
            <PillButton
              variant="default"
              size="large"
              label={t.bannerSection.cta}
              onClick={onOpenExperience}
              className="animate-cta-pulse"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
