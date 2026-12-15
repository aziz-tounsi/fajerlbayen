import React, { useEffect, useState } from 'react';
import { Lang, UI_COPY } from '../data/schoolData';
import { PillButton } from './Buttons';
import { useInView } from '../hooks/useInView';

interface TriptychSectionProps {
  lang: Lang;
  onOpenEnroll: () => void;
}

export const TriptychSection: React.FC<TriptychSectionProps> = ({
  lang,
  onOpenEnroll,
}) => {
  const t = UI_COPY[lang];
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.18);
  const [parallaxShift, setParallaxShift] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerRatio =
        (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) /
        window.innerHeight;
      setParallaxShift(Math.max(-1, Math.min(1, centerRatio)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionRef]);

  return (
    <section ref={sectionRef} className="c-standout-triptych">
      {/* Top-Left Torn Geometric Mask Image with scroll parallax */}
      <div
        className="c-standout-triptych_img -first will-change-transform"
        style={{
          transform: `translate3d(0, ${parallaxShift * -24}px, 0)`,
        }}
      >
        <img
          src="/images/triptych-reading.jpg"
          alt="Bibliothèque et coin lecture bilingue Fajr AlBayan à Kairouan"
          className="c-standout-triptych_mask"
        />
      </div>

      {/* Right Full-Height Torn Geometric Mask Image with counter parallax */}
      <div
        className="c-standout-triptych_img -second will-change-transform"
        style={{
          transform: `translate3d(0, ${parallaxShift * 26}px, 0)`,
        }}
      >
        <img
          src="/images/triptych-classroom.jpg"
          alt="Enseignante accompagnant les élèves en classe à l'École Primaire Privée Fajr AlBayan"
          className="c-standout-triptych_mask object-top"
        />
      </div>

      {/* Bottom-Left Torn Geometric Mask Image */}
      <div
        className="c-standout-triptych_img -third will-change-transform"
        style={{
          transform: `translate3d(0, ${parallaxShift * -16}px, 0)`,
        }}
      >
        <img
          src="/images/triptych-collab.jpg"
          alt="Élèves collaborant ensemble dans l'atrium lumineux de Fajr AlBayan"
          className="c-standout-triptych_mask"
        />
      </div>

      {/* Centered Callout with reveal animation */}
      <div className="relative z-20 px-6 pt-56 pb-44 sm:py-24 max-w-2xl mx-auto text-center flex flex-col items-center gap-6 sm:gap-7">
        <h2
          className={`heading-lg text-[#181A1E] text-balance reveal-up ${
            inView ? 'is-visible' : ''
          }`}
        >
          {t.triptychSection.titlePrefix}
          <span className="inline-block relative">
            <em className="not-italic">{t.triptychSection.titleEm}</em>
            <svg
              viewBox="0 0 280 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-3 overflow-visible mt-0.5"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 12C82 7 195 5 277 9"
                stroke="#7F88A4"
                strokeWidth="2.8"
                strokeLinecap="round"
                className="c-svg-draw-path"
                style={{
                  strokeDasharray: 320,
                  strokeDashoffset: inView ? 0 : 320,
                }}
              />
            </svg>
          </span>
        </h2>

        <div
          style={{ transitionDelay: '130ms' }}
          className={`reveal-up ${inView ? 'is-visible' : ''}`}
        >
          <PillButton
            variant="default"
            size="large"
            label={t.triptychSection.cta}
            iconType="external"
            onClick={onOpenEnroll}
          />
        </div>
      </div>
    </section>
  );
};
