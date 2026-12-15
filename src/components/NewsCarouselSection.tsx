import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Lang, NEWS_ITEMS, UI_COPY } from '../data/schoolData';
import { PillButton } from './Buttons';
import { useInView } from '../hooks/useInView';

interface NewsCarouselSectionProps {
  lang: Lang;
  reducedMotion: boolean;
  onSelectNews: (newsId: string) => void;
}

export const NewsCarouselSection: React.FC<NewsCarouselSectionProps> = ({
  lang,
  reducedMotion,
  onSelectNews,
}) => {
  const t = UI_COPY[lang];
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.1);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop mouse drag-to-scroll state (touch uses 100% native momentum scroll-snap!)
  const mouseDragRef = useRef<{
    startX: number;
    scrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const scrollToIndex = (index: number) => {
    const rail = railRef.current;
    const card = cardRefs.current[index];
    if (!rail || !card) return;
    const railRect = rail.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta =
      window.innerWidth >= 1024
        ? cardRect.left - railRect.left - 32
        : cardRect.left - railRect.left - (railRect.width - cardRect.width) / 2;
    rail.scrollBy({ left: delta, behavior: 'smooth' });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const next = activeIndex <= 0 ? NEWS_ITEMS.length - 1 : activeIndex - 1;
    scrollToIndex(next);
  };

  const handleNext = () => {
    const next = activeIndex >= NEWS_ITEMS.length - 1 ? 0 : activeIndex + 1;
    scrollToIndex(next);
  };

  const onRailScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const railRect = rail.getBoundingClientRect();
    const targetX =
      window.innerWidth >= 1024
        ? railRect.left + railRect.width * 0.25
        : railRect.left + railRect.width / 2;
    let closest = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const r = card.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - targetX);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    });
    if (closest !== activeIndex) setActiveIndex(closest);
  };

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || e.button !== 0) return;
    mouseDragRef.current = {
      startX: e.clientX,
      scrollLeft: rail.scrollLeft,
      moved: false,
    };
    suppressClickRef.current = false;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mouseDragRef.current || !railRef.current) return;
    const dx = e.clientX - mouseDragRef.current.startX;
    if (Math.abs(dx) > 6) {
      mouseDragRef.current.moved = true;
      suppressClickRef.current = true;
    }
    railRef.current.scrollLeft = mouseDragRef.current.scrollLeft - dx;
  };

  const endMouseDrag = () => {
    mouseDragRef.current = null;
    setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  return (
    <section
      id="news-section"
      ref={sectionRef}
      className="py-12 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div
        className={`px-4 sm:px-8 mb-8 sm:mb-14 reveal-up ${
          inView ? 'is-visible' : ''
        }`}
      >
        <h2 className="heading-xxl text-center text-[#181A1E] text-balance">
          {t.newsSection.title}
        </h2>
      </div>

      {/* Native Finger-Swipe + Desktop Mouse-Drag Scroll-Snap Rail (ALL 5 cards!) */}
      <div
        style={{ transitionDelay: '100ms' }}
        className={`reveal-up ${inView ? 'is-visible' : ''}`}
      >
        <div
          ref={railRef}
          onScroll={onRailScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={endMouseDrag}
          onMouseLeave={endMouseDrag}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-5 sm:px-8 max-w-[1440px] mx-auto py-4 cursor-grab active:cursor-grabbing"
        >
          {NEWS_ITEMS.map((item, idx) => {
            const isFlat = idx === activeIndex || idx === activeIndex + 1;
            const tiltClass = reducedMotion
              ? ''
              : isFlat
                ? 'rotate-0'
                : 'lg:rotate-3 rotate-[1.8deg]';

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="w-[86vw] max-w-[390px] sm:max-w-none sm:w-[66%] lg:w-[44%] shrink-0 snap-center lg:snap-start"
              >
                <div
                  className={`h-full transition-transform duration-300 ${tiltClass}`}
                >
                  <article
                    onClick={() => {
                      if (!suppressClickRef.current) onSelectNews(item.id);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectNews(item.id);
                      }
                    }}
                    className="c-tile-news min-h-[220px] sm:min-h-[275px]"
                  >
                    <div className="col-span-7 flex flex-col justify-between gap-4">
                      <div>
                        <time
                          dateTime={item.isoDate}
                          className="block text-xs sm:text-sm font-medium text-[#8D919F]"
                        >
                          {item.date[lang]}
                        </time>
                        <h3 className="c-tile-news_title text-base sm:text-xl font-semibold leading-snug text-[#181A1E] mt-2.5 line-clamp-4">
                          {item.title[lang]}
                        </h3>
                      </div>

                      <div>
                        <PillButton
                          variant="navy"
                          size="default"
                          iconOnly
                          label={t.newsSection.readMore}
                          onClick={() => {
                            if (!suppressClickRef.current) onSelectNews(item.id);
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-span-5 flex items-center justify-end">
                      <div className="w-full aspect-square rounded-[22px] sm:rounded-[24px] overflow-hidden bg-[#EEF2F6]">
                        <img
                          src={item.image}
                          alt={item.title[lang]}
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 pointer-events-none"
                          style={{
                            objectPosition:
                              item.imagePosition || 'center center',
                          }}
                        />
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered Prev / Next Controls + Progress Dots */}
        <div className="flex flex-col items-center gap-4 mt-6 sm:mt-8">
          <div className="flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.newsSection.prev}
              className="w-12 h-12 rounded-full bg-[#8D919F]/35 hover:bg-[#181A1E] text-[#181A1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.newsSection.next}
              className="w-12 h-12 rounded-full bg-[#181A1E] text-white hover:bg-[#22252B] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {NEWS_ITEMS.map((n, idx) => (
              <button
                key={n.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#181A1E]'
                    : 'w-1.5 bg-[#8D919F]/45 hover:bg-[#8D919F]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
