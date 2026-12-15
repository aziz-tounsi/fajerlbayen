import React, { useEffect, useState } from 'react';
import { Lang, UI_COPY } from '../data/schoolData';

interface HeroSectionProps {
  lang: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const t = UI_COPY[lang];
  const [scrollY, setScrollY] = useState(0);
  const [underlineDrawn, setUnderlineDrawn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setUnderlineDrawn(true), 220);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.14, 90);

  return (
    <section id="top" className="c-hero-home">
      {/* Dark Asymmetric Curved Header Block */}
      <div className="c-hero-home_head">
        <div className="max-w-[1680px] mx-auto">
          <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#8D919F]">
              <span className="w-2 h-2 rounded-full bg-[#DDA00C]" />
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 id="page-heading" className="c-split-title -diagonal">
            <span className="block heading-xxl c-split-title_line-first">
              {t.hero.line1}
            </span>
            <span className="block heading-xxl c-split-title_line-last mt-1 sm:mt-2 relative">
              <span className="inline-block relative">
                {t.hero.line2}
                {/* Hand-drawn SVG underline */}
                <svg
                  viewBox="0 0 680 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-3 sm:h-5 mt-1 overflow-visible"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 17C142 12 428 7 676 11"
                    stroke="#7F88A4"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    className="c-svg-draw-path"
                    style={{
                      strokeDasharray: 720,
                      strokeDashoffset: underlineDrawn ? 0 : 720,
                    }}
                  />
                </svg>
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Full-bleed AI-generated Hero Photograph with Scroll Parallax */}
      <div className="c-hero-home_media">
        <img
          src="/images/hero-students.jpg"
          alt="Élèves souriants de l'École Primaire Privée Fajr AlBayan à Kairouan"
          style={{
            transform: `translate3d(0, ${-parallaxOffset * 0.45}px, 0) scale(1.04)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181A1E]/25 via-transparent to-transparent" />
      </div>
    </section>
  );
};
