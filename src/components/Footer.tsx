import React from 'react';
import { Phone, Mail, MapPin, Facebook } from 'lucide-react';
import { Lang, SCHOOL_META, UI_COPY } from '../data/schoolData';
import { FajrCrestLogo } from './FajrCrestLogo';
import { PillButton } from './Buttons';

interface FooterProps {
  lang: Lang;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onOpenAbout: () => void;
  onOpenExperience: () => void;
  onOpenEnroll: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  reducedMotion,
  onToggleReducedMotion,
  onOpenAbout,
  onOpenExperience,
  onOpenEnroll,
}) => {
  const t = UI_COPY[lang];

  return (
    <footer className="c-footer">
      <div className="c-footer_card">
        <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16">
          {/* Upper Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
            {/* Left Brand + Contact Column — Centered on Mobile! */}
            <div className="md:col-span-5 flex flex-col justify-between gap-8 items-center text-center md:items-start md:text-start">
              <div>
                <a href="#top" className="inline-block">
                  <FajrCrestLogo className="w-36 sm:w-40" variant="brand" />
                </a>
              </div>

              <div className="flex flex-col gap-3.5 items-center md:items-start">
                <h3 className="heading-xs text-[#181A1E]">
                  {t.footer.contactTitle}
                </h3>

                <address className="not-italic">
                  <a
                    href={SCHOOL_META.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#44474F] hover:text-[#181A1E] hover:underline transition-colors"
                  >
                    {lang === 'fr' ? SCHOOL_META.addressFr : SCHOOL_META.addressAr}
                  </a>
                </address>

                <ul className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-2">
                  <li>
                    <PillButton
                      variant="grey"
                      size="large"
                      iconOnly
                      label={
                        lang === 'fr'
                          ? `Appeler ${SCHOOL_META.phoneDisplay}`
                          : `اتصل على ${SCHOOL_META.phoneDisplay}`
                      }
                      customIcon={<Phone className="w-4 h-4" />}
                      href={SCHOOL_META.phoneHref}
                    />
                  </li>
                  <li>
                    <PillButton
                      variant="grey"
                      size="large"
                      iconOnly
                      label={SCHOOL_META.email}
                      customIcon={<Mail className="w-4 h-4" />}
                      href={`mailto:${SCHOOL_META.email}`}
                    />
                  </li>
                  <li>
                    <PillButton
                      variant="grey"
                      size="large"
                      iconOnly
                      label={lang === 'fr' ? 'Facebook Fajr AlBayan' : 'صفحة فيسبوك فجر البيان'}
                      customIcon={<Facebook className="w-4 h-4" />}
                      href={SCHOOL_META.facebookUrl}
                      target="_blank"
                    />
                  </li>
                  <li>
                    <PillButton
                      variant="grey"
                      size="large"
                      iconOnly
                      label={lang === 'fr' ? 'Localisation Kairouan' : 'موقع المدرسة بالقيروان'}
                      customIcon={<MapPin className="w-4 h-4" />}
                      href={SCHOOL_META.mapUrl}
                      target="_blank"
                    />
                  </li>
                </ul>
              </div>
            </div>

            {/* Right 2x2 Directory Columns */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="flex flex-col gap-4">
                <h3 className="heading-xs text-[#181A1E]">
                  {t.footer.aboutColTitle}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-[#22252B]">
                  {t.footer.aboutLinks.map((label, i) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => {
                          if (i === 4) {
                            document
                              .getElementById('news-section')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          } else if (i === 5) {
                            onOpenEnroll();
                          } else {
                            onOpenAbout();
                          }
                        }}
                        className="hover:underline cursor-pointer text-start"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="heading-xs text-[#181A1E]">
                  {t.footer.familyColTitle}
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-[#22252B]">
                  {t.footer.partnerLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="heading-xs text-[#181A1E]">
                  {t.footer.careersTitle}
                </h3>
                <div>
                  <PillButton
                    variant="grey"
                    size="large"
                    label={t.footer.careersBtn}
                    iconType="external"
                    onClick={onOpenEnroll}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="heading-xs text-[#181A1E]">
                  {t.footer.experienceTitle}
                </h3>
                <div>
                  <PillButton
                    variant="grey"
                    size="large"
                    label={t.footer.experienceBtn}
                    onClick={onOpenExperience}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Reduced Motion Row */}
          <div className="pt-8 border-t border-[#EEF2F6] grid grid-cols-1 sm:grid-cols-12 gap-4 text-xs sm:text-sm text-[#7F88A4] items-end">
            <div className="sm:col-span-5">
              <p>{t.footer.copyright}</p>
            </div>

            <div className="sm:col-span-4 flex flex-col gap-1.5 items-start">
              {t.footer.legalLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-[#181A1E] hover:underline cursor-pointer"
                >
                  {link}
                </button>
              ))}
              <button
                type="button"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
                className="hover:text-[#181A1E] hover:underline cursor-pointer font-medium"
              >
                {reducedMotion
                  ? t.footer.restoreAnimations
                  : t.footer.reduceAnimations}
              </button>
            </div>

            <div className="sm:col-span-3 sm:text-end">
              <p>{t.footer.credit}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
