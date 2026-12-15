import React, { useEffect, useMemo, useState } from 'react';
import {
  Menu,
  Search,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Globe,
  Plus,
} from 'lucide-react';
import {
  Lang,
  NEWS_ITEMS,
  SCHOOL_META,
  SCHOOL_POLES,
  UI_COPY,
} from '../data/schoolData';
import { FajrCrestLogo } from './FajrCrestLogo';
import { PillButton, SplitButton } from './Buttons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  onOverlayChange?: (open: boolean) => void;
  onOpenAbout: () => void;
  onOpenPole: (poleId: string) => void;
  onOpenNews: (newsId: string) => void;
  onOpenExperience: () => void;
  onOpenEnroll: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  onOverlayChange,
  onOpenAbout,
  onOpenPole,
  onOpenNews,
  onOpenExperience,
  onOpenEnroll,
}) => {
  const t = UI_COPY[lang];
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'pedagogy' | null>(
    null
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accordionOpen, setAccordionOpen] = useState<'about' | 'pedagogy' | null>(
    'about'
  );

  // Notify parent when any floating drawer/search overlay opens so background scroll stays locked
  useEffect(() => {
    onOverlayChange?.(menuOpen || searchOpen);
  }, [menuOpen, searchOpen, onOverlayChange]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY + 6 && !openDropdown && !menuOpen && !searchOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y < 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [openDropdown, menuOpen, searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { poles: SCHOOL_POLES.slice(0, 3), news: NEWS_ITEMS.slice(0, 3) };
    return {
      poles: SCHOOL_POLES.filter(
        (p) =>
          p.title[lang].toLowerCase().includes(q) ||
          p.description[lang].toLowerCase().includes(q) ||
          p.subtitle[lang].toLowerCase().includes(q)
      ),
      news: NEWS_ITEMS.filter(
        (n) =>
          n.title[lang].toLowerCase().includes(q) ||
          n.summary[lang].toLowerCase().includes(q) ||
          n.category[lang].toLowerCase().includes(q)
      ),
    };
  }, [searchQuery, lang]);

  const scrollToSection = (id: string) => {
    setOpenDropdown(null);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`c-header ${hidden ? 'is-hidden' : ''} ${
          openDropdown ? 'has-dropdown-open' : ''
        }`}
      >
        <nav className="c-header_inner" aria-label="Navigation principale">
          {/* Left: Burger + Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setMenuOpen(true);
              }}
              aria-label={t.openNav}
              className="w-8 h-8 rounded-full bg-white text-[#181A1E] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer border border-black/10 shrink-0"
            >
              <Menu className="w-4 h-4" strokeWidth={2} />
            </button>

            <a
              href="#top"
              className="flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.16em] uppercase whitespace-nowrap truncate"
            >
              <img
                src="/images/fajr-logo.png"
                alt="Logo École Primaire Privée Fajr AlBayan"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-contain shrink-0 drop-shadow-xs"
              />
              <span>{lang === 'fr' ? 'FAJR ALBAYAN' : 'فجر البيان'}</span>
              <span
                className="hidden lg:inline-block text-[10px] font-medium opacity-60 tracking-normal"
                style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}
              >
                {lang === 'fr' ? 'فجر البيان' : 'FAJR ALBAYAN'}
              </span>
            </a>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-6 text-[11px] font-bold uppercase tracking-[0.06em]">
            <li>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))
                }
                aria-expanded={openDropdown === 'about'}
                className="inline-flex items-center gap-1 py-2 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <span>{t.nav.about}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'pedagogy' ? null : 'pedagogy'
                  )
                }
                aria-expanded={openDropdown === 'pedagogy'}
                className="inline-flex items-center gap-1 py-2 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <span>{t.nav.pedagogy}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'pedagogy' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('experience-section')}
                className="py-2 hover:opacity-75 transition-opacity cursor-pointer"
              >
                {t.nav.experience}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('news-section')}
                className="inline-flex items-center gap-1 py-2 hover:opacity-75 transition-opacity cursor-pointer"
              >
                <span>{t.nav.events}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </li>
          </ul>

          {/* Right Actions: Responsive Language Toggle + Search */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="h-8 px-2.5 sm:px-3 rounded-full bg-white/12 hover:bg-white/22 text-current text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer border border-current/15"
              title="Basculer Français / العربية"
            >
              <Globe className="w-3.5 h-3.5" />
              <span
                style={{
                  fontFamily:
                    lang === 'fr'
                      ? "'IBM Plex Sans Arabic', sans-serif"
                      : "'Manrope', sans-serif",
                }}
              >
                {t.switchLangLabel}
              </span>
            </button>

            <div className="hidden sm:block">
              <SplitButton
                label={t.searchLabel}
                variant={openDropdown ? 'grey' : 'default'}
                onClick={() => {
                  setOpenDropdown(null);
                  setSearchOpen(true);
                }}
                icon={<Search className="w-3.5 h-3.5" strokeWidth={2.2} />}
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setSearchOpen(true);
              }}
              aria-label={t.searchLabel}
              className="sm:hidden w-8 h-8 rounded-full bg-white text-[#181A1E] flex items-center justify-center cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </nav>
      </header>

      {/* Backdrop blur when dropdown is open */}
      {openDropdown && (
        <div
          className="fixed inset-0 top-[var(--header-height)] bg-[#181A1E]/25 backdrop-blur-xs z-40"
          onClick={() => setOpenDropdown(null)}
        />
      )}

      {/* Curved-bottom Desktop Dropdown Panel */}
      <div
        data-lenis-prevent
        className={`c-header-dropdown ${openDropdown ? 'is-open' : ''}`}
        aria-hidden={!openDropdown}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <div className="aspect-3/2 rounded-[26px] overflow-hidden shadow-md">
              <img
                src={
                  openDropdown === 'pedagogy'
                    ? '/images/news-languages.jpg'
                    : '/images/triptych-classroom.jpg'
                }
                alt={SCHOOL_META.nameFr}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-5">
            <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#181A1E]">
              {openDropdown === 'pedagogy'
                ? t.dropdowns.pedagogyCallout
                : t.dropdowns.aboutCallout}
            </p>
            <div>
              <PillButton
                variant="grey"
                size="default"
                label={
                  openDropdown === 'pedagogy'
                    ? t.dropdowns.pedagogyCta
                    : t.dropdowns.aboutCta
                }
                onClick={() => {
                  const target = openDropdown;
                  setOpenDropdown(null);
                  if (target === 'pedagogy') scrollToSection('poles-section');
                  else onOpenAbout();
                }}
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <ul
              className={
                openDropdown === 'pedagogy'
                  ? 'grid grid-cols-1 sm:grid-cols-2 gap-2'
                  : 'flex flex-col gap-2'
              }
            >
              {(openDropdown === 'pedagogy'
                ? t.dropdowns.pedagogyLinks
                : t.dropdowns.aboutLinks
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      if (
                        item.id === 'vision' ||
                        item.id === 'story' ||
                        item.id === 'team'
                      ) {
                        onOpenAbout();
                      } else if (item.id === 'news') {
                        scrollToSection('news-section');
                      } else if (item.id.startsWith('annee-')) {
                        onOpenPole(item.id);
                      }
                    }}
                    className="w-full px-4 py-2.5 rounded-[18px] text-sm sm:text-base font-semibold text-[#181A1E] hover:bg-[#EEF2F6] transition-colors cursor-pointer text-start flex items-center justify-between gap-2 group"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Slide-out Full Menu Drawer (c-menu) with isolated scroll */}
      {menuOpen && (
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[200] flex"
        >
          <div
            className="absolute inset-0 bg-[#181A1E]/45 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            data-lenis-prevent
            className="relative z-10 w-full max-w-md bg-white text-[#181A1E] h-full flex flex-col justify-between p-6 overflow-y-auto overscroll-contain custom-scroll shadow-2xl rounded-e-[34px]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.closeMenu}
                  className="w-9 h-9 rounded-full bg-[#EEF2F6] text-[#181A1E] flex items-center justify-center hover:bg-[#181A1E] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="h-8 px-3.5 rounded-full bg-[#EEF2F6] text-[#181A1E] text-xs font-bold hover:bg-[#181A1E] hover:text-white transition-colors cursor-pointer"
                >
                  {t.switchLangLabel}
                </button>
              </div>

              <div className="flex items-center justify-between bg-[#EEF2F6] rounded-[24px] p-4 mb-6">
                <div>
                  <div className="font-serif text-2xl font-medium text-[#181A1E]">
                    {lang === 'fr'
                      ? SCHOOL_META.shortNameFr
                      : SCHOOL_META.shortNameAr}
                  </div>
                  <div className="text-xs text-[#7F88A4] font-medium">
                    {lang === 'fr' ? SCHOOL_META.nameAr : SCHOOL_META.nameFr}
                  </div>
                </div>
                <FajrCrestLogo className="w-16" showText={false} />
              </div>

              <div className="flex flex-col gap-3">
                {/* Accordion 1 */}
                <div className="bg-[#EEF2F6] rounded-[24px] p-4">
                  <button
                    type="button"
                    onClick={() =>
                      setAccordionOpen((prev) =>
                        prev === 'about' ? null : 'about'
                      )
                    }
                    className="w-full flex items-center justify-between font-semibold text-lg cursor-pointer"
                  >
                    <span>{t.nav.about}</span>
                    <Plus
                      className={`w-4 h-4 transition-transform ${
                        accordionOpen === 'about' ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  {accordionOpen === 'about' && (
                    <ul className="mt-3 pt-3 border-t border-white flex flex-col gap-2 text-sm text-[#44474F]">
                      {t.dropdowns.aboutLinks.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuOpen(false);
                              if (item.id === 'news')
                                scrollToSection('news-section');
                              else onOpenAbout();
                            }}
                            className="w-full px-3 py-1.5 rounded-[14px] hover:bg-white hover:text-[#181A1E] font-medium cursor-pointer text-start transition-colors"
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Accordion 2 */}
                <div className="bg-[#EEF2F6] rounded-[24px] p-4">
                  <button
                    type="button"
                    onClick={() =>
                      setAccordionOpen((prev) =>
                        prev === 'pedagogy' ? null : 'pedagogy'
                      )
                    }
                    className="w-full flex items-center justify-between font-semibold text-lg cursor-pointer"
                  >
                    <span>{t.nav.pedagogy}</span>
                    <Plus
                      className={`w-4 h-4 transition-transform ${
                        accordionOpen === 'pedagogy' ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  {accordionOpen === 'pedagogy' && (
                    <ul className="mt-3 pt-3 border-t border-white flex flex-col gap-2 text-sm text-[#44474F]">
                      {SCHOOL_POLES.map((pole) => (
                        <li key={pole.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setMenuOpen(false);
                              onOpenPole(pole.id);
                            }}
                            className="w-full px-3 py-1.5 rounded-[14px] hover:bg-white hover:text-[#181A1E] font-medium cursor-pointer text-start transition-colors"
                          >
                            {pole.title[lang].replace('\n', ' · ')}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenExperience();
                  }}
                  className="bg-[#EEF2F6] rounded-[24px] p-4 font-semibold text-lg text-start hover:bg-[#181A1E] hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.experience}
                </button>
              </div>
            </div>

            <div className="pt-6">
              <PillButton
                variant="navy"
                size="large"
                label={t.triptychSection.cta}
                iconType="external"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenEnroll();
                }}
              />
            </div>
          </aside>
        </div>
      )}

      {/* Search Modal (c-search-modal) with isolated scroll */}
      {searchOpen && (
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="fixed inset-0 z-[500] flex items-start justify-center pt-16 sm:pt-20 px-4"
        >
          <div
            className="absolute inset-0 bg-[#181A1E]/45 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-[34px] shadow-2xl text-[#181A1E] overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EEF2F6]">
                <div className="flex items-center gap-3 flex-grow">
                  <Search className="w-5 h-5 text-[#7F88A4]" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full text-lg font-medium outline-none bg-transparent placeholder:text-[#8D919F]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label={t.closeMenu}
                  className="w-8 h-8 rounded-full bg-[#181A1E] text-white flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                data-lenis-prevent
                className="mt-5 grid sm:grid-cols-2 gap-6 max-h-[60dvh] overflow-y-auto overscroll-contain custom-scroll"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#7F88A4] mb-3">
                    {t.polesSection.title}
                  </div>
                  <div className="flex flex-col gap-2">
                    {searchResults.poles.map((pole) => (
                      <button
                        key={pole.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onOpenPole(pole.id);
                        }}
                        className="p-3 rounded-[18px] bg-[#EEF2F6] hover:bg-[#181A1E] hover:text-white text-start transition-colors cursor-pointer"
                      >
                        <div className="font-semibold text-sm">
                          {pole.title[lang].replace('\n', ' · ')}
                        </div>
                        <div className="text-xs opacity-70 mt-0.5">
                          {pole.subtitle[lang]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#7F88A4] mb-3">
                    {t.newsSection.title}
                  </div>
                  <div className="flex flex-col gap-2">
                    {searchResults.news.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onOpenNews(item.id);
                        }}
                        className="p-3 rounded-[18px] bg-[#EEF2F6] hover:bg-[#181A1E] hover:text-white text-start transition-colors cursor-pointer"
                      >
                        <div className="text-[11px] opacity-65">
                          {item.date[lang]}
                        </div>
                        <div className="font-semibold text-sm line-clamp-2 mt-0.5">
                          {item.title[lang]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
