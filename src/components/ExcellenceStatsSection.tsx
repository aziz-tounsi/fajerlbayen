import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Lang, STAT_CARDS, UI_COPY } from '../data/schoolData';
import { PillButton } from './Buttons';
import { useInView } from '../hooks/useInView';

interface ExcellenceStatsSectionProps {
  lang: Lang;
  reducedMotion: boolean;
  onOpenAbout: () => void;
}

export const ExcellenceStatsSection: React.FC<ExcellenceStatsSectionProps> = ({
  lang,
  reducedMotion,
  onOpenAbout,
}) => {
  const t = UI_COPY[lang];
  const circleRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const [circleDrawn, setCircleDrawn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mobile native scroll-snap binder deck state
  const { ref: mobileRevealRef, inView: mobileInView } = useInView(0.1);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mobileIdx, setMobileIdx] = useState(0);
  const mouseDragRef = useRef<{ startX: number; scrollLeft: number } | null>(null);

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setCircleDrawn(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = trackWrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalTravel = rect.height - window.innerHeight;
      if (totalTravel <= 0) {
        setScrollProgress(0);
        return;
      }
      const raw = -rect.top / totalTravel;
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const direction = lang === 'ar' ? -1 : 1;
  const trackShiftVw = reducedMotion ? -12 : 34 - scrollProgress * 168;

  // Scroll mobile rail smoothly to any card index (works identically in LTR & RTL!)
  const scrollMobileTo = (index: number) => {
    const rail = mobileRailRef.current;
    const card = mobileCardRefs.current[index];
    if (!rail || !card) return;
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta =
      cardRect.left - railRect.left - (railRect.width - cardRect.width) / 2;
    rail.scrollBy({ left: delta, behavior: 'smooth' });
    setMobileIdx(index);
  };

  // Detect active centered card while user swipes naturally with fingers or mouse
  const onMobileRailScroll = () => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const railRect = rail.getBoundingClientRect();
    const railCenter = railRect.left + railRect.width / 2;
    let closest = 0;
    let bestDist = Infinity;
    mobileCardRefs.current.forEach((card, i) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - railCenter);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    });
    if (closest !== mobileIdx) setMobileIdx(closest);
  };

  // Optional mouse click-and-drag support on narrow desktop windows
  const onRailMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    mouseDragRef.current = { startX: e.clientX, scrollLeft: rail.scrollLeft };
  };
  const onRailMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mouseDragRef.current || !mobileRailRef.current) return;
    const dx = e.clientX - mouseDragRef.current.startX;
    mobileRailRef.current.scrollLeft = mouseDragRef.current.scrollLeft - dx;
  };
  const endRailMouseDrag = () => {
    mouseDragRef.current = null;
  };

  return (
    <section className="relative">
      {/* Diagonal Title + Sweeping Elliptical SVG Loop */}
      <div
        ref={circleRef}
        className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-6 sm:pt-10 sm:pb-12 relative overflow-hidden"
      >
        <div className="relative max-w-5xl mx-auto py-6 sm:py-16">
          {/* Desktop Elliptical Loop */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full hidden sm:block overflow-visible"
            viewBox="0 0 1128 552"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M501.453 2.53784C392.882 8.23218 186.101 56.287 50.6536 218.926C-63.8698 356.441 140.999 489 390.999 489C640.999 489 794.999 455.127 1030.5 305.727C1105.94 257.868 1236.93 95.6496 940.522 45.3017C570.008 -17.6332 262.999 141.727 165.499 218.927C85.2384 282.477 -44.211 465.854 18.7868 549.961"
              stroke="#7F88A4"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="c-svg-draw-path"
              style={{
                strokeDasharray: 3200,
                strokeDashoffset: circleDrawn ? 0 : 3200,
              }}
            />
          </svg>

          {/* Mobile Elliptical Loop */}
          <svg
            className="pointer-events-none absolute inset-0 w-full h-full sm:hidden overflow-visible"
            viewBox="0 0 663 223"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M312.402 2.13767C250.069 0.45824 129.481 13.4609 43.8985 79.0866C-28.4633 134.574 81.9511 200.139 224.822 209.715C367.692 219.291 457.404 210.441 599.499 154.412C645.017 136.464 728.034 70.8512 561.172 37.5756C352.594 -4.01892 169.131 53.6072 109.531 83.4858C60.468 108.081 -22.7295 182.966 9.04408 222"
              stroke="#8D919F"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="c-svg-draw-path"
              style={{
                strokeDasharray: 1800,
                strokeDashoffset: circleDrawn ? 0 : 1800,
              }}
            />
          </svg>

          <h2 className="c-split-title -diagonal relative z-10 px-4 sm:px-14">
            <span className="block heading-xl c-split-title_line-first text-[#181A1E]">
              {t.excellence.line1}
            </span>
            <span className="block heading-xl c-split-title_line-last text-[#181A1E] mt-1 sm:mt-4">
              {t.excellence.line2}
            </span>
          </h2>
        </div>
      </div>

      {/* Desktop Sticky Horizontal Binder-Hole Card Runway */}
      <div
        ref={trackWrapperRef}
        className="hidden lg:block relative h-[165vh] -mt-36"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-between pt-20 pb-10 overflow-hidden">
          <div className="flex-grow flex items-center">
            <div
              className="flex items-center gap-6 px-8 will-change-transform"
              style={{
                transform: `translate3d(${trackShiftVw * direction}vw, 0, 0)`,
              }}
            >
              {STAT_CARDS.map((card, idx) => {
                const baseRotations = [-4, 4, -2, 3, -4, 3, -3, 2];
                const dynamicTilt = reducedMotion
                  ? baseRotations[idx % baseRotations.length]
                  : baseRotations[idx % baseRotations.length] +
                    (idx % 2 === 0 ? -1 : 1) * (scrollProgress * 6 - 3);
                const verticalOffset = idx % 2 === 0 ? 18 : -18;

                return (
                  <div
                    key={card.id}
                    className="w-[290px] xl:w-[325px] shrink-0"
                    style={{
                      transform: `translate3d(0, ${verticalOffset}px, 0) rotate(${dynamicTilt}deg)`,
                    }}
                  >
                    <article
                      className={`c-standout-statistic_card theme-${card.theme}`}
                    >
                      <div className="text-5xl xl:text-6xl font-bold tracking-tight">
                        {card.value[lang]}
                      </div>
                      <p className="text-sm xl:text-base font-medium leading-snug text-balance max-w-[88%] opacity-90">
                        {card.description[lang]}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center pt-4 z-10">
            <PillButton
              variant="default"
              size="large"
              label={t.excellence.cta}
              onClick={onOpenAbout}
            />
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Native Finger-Swipeable Scroll-Snap Binder Rail (ALL 8 cards!) */}
      <div
        ref={mobileRevealRef}
        className={`lg:hidden pt-2 pb-12 reveal-up ${
          mobileInView ? 'is-visible' : ''
        }`}
      >
        <div
          ref={mobileRailRef}
          onScroll={onMobileRailScroll}
          onMouseDown={onRailMouseDown}
          onMouseMove={onRailMouseMove}
          onMouseUp={endRailMouseDrag}
          onMouseLeave={endRailMouseDrag}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-[11%] py-4 cursor-grab active:cursor-grabbing"
        >
          {STAT_CARDS.map((card, idx) => {
            const active = idx === mobileIdx;
            const tilt = reducedMotion
              ? 0
              : active
                ? idx % 2 === 0
                  ? -1.8
                  : 1.8
                : idx % 2 === 0
                  ? 3.2
                  : -3.2;

            return (
              <div
                key={card.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                className="w-[78vw] max-w-[300px] sm:w-[48%] shrink-0 snap-center transition-transform duration-300"
                style={{
                  transform: `rotate(${tilt}deg) scale(${active ? 1 : 0.94})`,
                }}
              >
                <article className={`c-standout-statistic_card theme-${card.theme}`}>
                  <div className="text-4xl sm:text-5xl font-bold tracking-tight">
                    {card.value[lang]}
                  </div>
                  <p className="text-sm font-medium leading-snug text-balance max-w-[90%] opacity-90">
                    {card.description[lang]}
                  </p>
                </article>
              </div>
            );
          })}
        </div>

        {/* Mobile Deck Indicators + Arrows */}
        <div className="flex items-center justify-center gap-3 mt-4 px-4">
          <button
            type="button"
            onClick={() =>
              scrollMobileTo(mobileIdx <= 0 ? STAT_CARDS.length - 1 : mobileIdx - 1)
            }
            aria-label={t.newsSection.prev}
            className="w-10 h-10 rounded-full bg-white text-[#181A1E] shadow-xs flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          </button>

          <div className="flex items-center gap-1.5">
            {STAT_CARDS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollMobileTo(idx)}
                aria-label={c.id}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === mobileIdx ? 'w-5 bg-[#181A1E]' : 'w-1.5 bg-[#8D919F]/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              scrollMobileTo(mobileIdx >= STAT_CARDS.length - 1 ? 0 : mobileIdx + 1)
            }
            aria-label={t.newsSection.next}
            className="w-10 h-10 rounded-full bg-[#181A1E] text-white shadow-xs flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="flex justify-center mt-8">
          <PillButton
            variant="default"
            size="large"
            label={t.excellence.cta}
            onClick={onOpenAbout}
          />
        </div>
      </div>
    </section>
  );
};
