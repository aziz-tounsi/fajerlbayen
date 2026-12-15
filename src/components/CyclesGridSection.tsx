import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Lang, SCHOOL_POLES, UI_COPY } from '../data/schoolData';
import { PoleShieldEmblem } from './FajrCrestLogo';
import { useInView } from '../hooks/useInView';

interface CyclesGridSectionProps {
  lang: Lang;
  reducedMotion: boolean;
  onSelectPole: (poleId: string) => void;
}

export const CyclesGridSection: React.FC<CyclesGridSectionProps> = ({
  lang,
  reducedMotion,
  onSelectPole,
}) => {
  const t = UI_COPY[lang];
  const { ref, inView } = useInView<HTMLElement>(0.12);

  // Mobile 2-column alternating gentle tilts + Desktop floating 4+2 masonry tilts
  const cardTransforms = [
    'rotate-[-2deg] lg:rotate-[-2.5deg] lg:translate-y-12',
    'rotate-[2deg] lg:rotate-[2.5deg] lg:-translate-y-2',
    'rotate-[1.5deg] lg:rotate-[-1.2deg] lg:translate-y-2',
    'rotate-[-1.8deg] lg:rotate-[-2.2deg] lg:translate-y-14',
    'rotate-[-1.5deg] lg:rotate-[1.6deg] lg:translate-y-2',
    'rotate-[2deg] lg:rotate-[-1.8deg] lg:translate-y-4',
  ];

  return (
    <section
      id="poles-section"
      ref={ref}
      className="px-4 sm:px-8 py-12 sm:py-24 max-w-[1460px] mx-auto"
    >
      <div
        className={`text-center mb-8 sm:mb-16 reveal-up ${
          inView ? 'is-visible' : ''
        }`}
      >
        <h2 className="heading-lg text-[#181A1E] max-w-md mx-auto text-balance">
          {t.polesSection.title}
        </h2>
      </div>

      {/* Compact 2-column tilted grid on mobile, floating 4+2 layout on desktop */}
      <div className="grid grid-cols-2 lg:flex lg:flex-wrap lg:justify-center gap-3 sm:gap-5">
        {SCHOOL_POLES.map((pole, idx) => (
          <div
            key={pole.id}
            style={{
              transitionDelay: reducedMotion ? '0ms' : `${idx * 75}ms`,
            }}
            className={`lg:w-[calc(25%-1rem)] reveal-up ${
              inView ? 'is-visible' : ''
            }`}
          >
            <div
              className={`h-full transition-transform duration-500 ${
                reducedMotion ? '' : cardTransforms[idx]
              }`}
            >
              <article
                onClick={() => onSelectPole(pole.id)}
                style={
                  {
                    '--tile-accent': pole.accentPrimary,
                  } as React.CSSProperties
                }
                className="c-family-grid_tile group h-full !p-3.5 sm:!p-6 !aspect-auto min-h-[146px] sm:min-h-0 sm:!aspect-[4/3]"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPole(pole.id);
                  }
                }}
              >
                {/* Subtle photo reveal on hover */}
                <div className="c-family-grid_tile_bg">
                  <img
                    src={pole.image}
                    alt={pole.title[lang]}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: pole.imagePosition || 'center center',
                    }}
                  />
                </div>

                <div className="c-family-grid_tile_content">
                  <div>
                    <h3 className="text-sm sm:text-xl font-semibold leading-snug whitespace-pre-line">
                      {pole.title[lang]}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-medium opacity-60 group-hover:opacity-90 mt-1 sm:mt-1.5 transition-opacity line-clamp-2">
                      {pole.subtitle[lang]}
                    </p>
                  </div>

                  <div className="flex items-end justify-between mt-3 sm:mt-4">
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>{t.newsSection.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                    <div className="ms-auto">
                      <PoleShieldEmblem
                        primary={pole.accentPrimary}
                        secondary={pole.accentSecondary}
                        size={28}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
