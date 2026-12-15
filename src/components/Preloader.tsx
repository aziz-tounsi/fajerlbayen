import React, { useEffect, useState } from 'react';
import { FajrCrestLogo } from './FajrCrestLogo';
import { Lang } from '../data/schoolData';

export const Preloader: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [done, setDone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 320);
    const t2 = setTimeout(() => setUnmounted(true), 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (unmounted) return null;

  return (
    <div className={`c-preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="flex flex-col items-center gap-4 px-6 text-center">
        <FajrCrestLogo className="w-24 sm:w-28" variant="mono-light" showText={false} />
        <div className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.26em]">
          FAJR ALBAYAN · فجر البيان
        </div>
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#8D919F] font-semibold">
          <span>{lang === 'fr' ? 'Année préparatoire' : 'السنة التحضيرية'}</span>
          <span className="w-1 h-1 rounded-full bg-[#DDA00C]" />
          <span>{lang === 'fr' ? 'Enseignement de base' : 'التعليم الابتدائي'}</span>
          <span className="w-1 h-1 rounded-full bg-[#DDA00C]" />
          <span>{lang === 'fr' ? 'Kairouan' : 'القيروان'}</span>
        </div>
      </div>
    </div>
  );
};
