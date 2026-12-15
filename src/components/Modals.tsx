import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  MapPin,
  Calendar,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  Check,
  Loader2,
  Mail,
  AlertCircle,
  Copy,
} from 'lucide-react';
import {
  Lang,
  NEWS_ITEMS,
  SCHOOL_META,
  SCHOOL_POLES,
} from '../data/schoolData';
import { FajrCrestLogo, PoleShieldEmblem } from './FajrCrestLogo';
import { PillButton } from './Buttons';

export type ModalState =
  | { type: 'none' }
  | { type: 'about' }
  | { type: 'experience' }
  | { type: 'enroll' }
  | { type: 'pole'; id: string }
  | { type: 'news'; id: string };

interface ModalsProps {
  modal: ModalState;
  lang: Lang;
  onClose: () => void;
  onSwitchModal: (next: ModalState) => void;
}

interface SelectOption {
  value: string;
  label: { fr: string; ar: string };
}

const GRADE_OPTIONS: SelectOption[] = [
  {
    value: 'Année préparatoire (5 ans)',
    label: { fr: 'Année préparatoire (5 ans)', ar: 'السنة التحضيرية (5 سنوات)' },
  },
  {
    value: '1re année de base',
    label: { fr: '1re année de base (1er Degré)', ar: 'السنة الأولى أساسي (الدرجة الأولى)' },
  },
  {
    value: '2e année de base',
    label: { fr: '2e année de base (1er Degré)', ar: 'السنة الثانية أساسي (الدرجة الأولى)' },
  },
  {
    value: '3e année de base',
    label: { fr: '3e année de base (2e Degré)', ar: 'السنة الثالثة أساسي (الدرجة الثانية)' },
  },
  {
    value: '4e année de base',
    label: { fr: '4e année de base (2e Degré)', ar: 'السنة الرابعة أساسي (الدرجة الثانية)' },
  },
  {
    value: '5e année de base',
    label: { fr: '5e année de base (3e Degré)', ar: 'السنة الخامسة أساسي (الدرجة الثالثة)' },
  },
  {
    value: '6e année de base (Prépa Sixième)',
    label: {
      fr: '6e année de base (Prépa Sixième)',
      ar: 'السنة السادسة أساسي (تأهيل السيزيام)',
    },
  },
];

const CustomSelect: React.FC<{
  value: string;
  onChange: (val: string) => void;
  options: SelectOption[];
  lang: Lang;
}> = ({ value, onChange, options, lang }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className={`w-full rounded-[20px] px-4 py-3.5 text-sm font-semibold flex items-center justify-between gap-3 transition-all cursor-pointer border-2 ${
          open
            ? 'bg-white border-[#181A1E] shadow-sm text-[#181A1E]'
            : 'bg-[#EEF2F6] hover:bg-[#E7E8EB] border-transparent text-[#181A1E]'
        }`}
      >
        <span className="truncate">{current.label[lang]}</span>
        <span
          className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-all duration-200 ${
            open ? 'bg-[#181A1E] text-white rotate-180' : 'bg-white text-[#181A1E]'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="animate-select-in absolute left-0 right-0 bottom-full mb-2 z-40 bg-white rounded-[24px] p-2 shadow-[0_24px_60px_rgba(24,26,30,0.18)] border border-[#E7E8EB] max-h-60 overflow-y-auto overscroll-contain custom-scroll space-y-1"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`w-full rounded-[16px] px-4 py-2.5 text-sm font-medium flex items-center justify-between gap-2 text-start transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#181A1E] text-white font-semibold'
                      : 'text-[#22252B] hover:bg-[#EEF2F6]'
                  }`}
                >
                  <span>{option.label[lang]}</span>
                  {isSelected && <Check className="w-4 h-4 shrink-0 text-[#DDA00C]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const GALLERY_FRAMES = [
  {
    src: '/images/campus-banner.jpg',
    fr: 'Architecture du campus de Fajr AlBayan à l’aube — Kairouan',
    ar: 'هندسة فضاء مدرسة فجر البيان عند الفجر — القيروان',
  },
  {
    src: '/images/hero-students.jpg',
    fr: 'Sourires et vie scolaire en plein air dans la cour du campus',
    ar: 'بهجة التلاميذ في الساحة المدرسية المشرقة',
  },
  {
    src: '/images/triptych-classroom.jpg',
    fr: 'Accompagnement attentif et classes à effectif maîtrisé',
    ar: 'مرافقة تربوية دقيقة وأقسام مريحة ومضيئة',
  },
  {
    src: '/images/news-languages.jpg',
    fr: 'Pôle Langues avec l’Alliance Française Kairouan & MEDEX',
    ar: 'قطب اللغات بالشراكة مع المعهد الفرنسي بالقيروان ومركز MEDEX',
  },
  {
    src: '/images/triptych-reading.jpg',
    fr: 'Bibliothèque bilingue et ateliers d’éveil littéraire',
    ar: 'مكتبة ثنائية اللغة وفضاء للمطالعة والإبداع',
  },
  {
    src: '/images/triptych-collab.jpg',
    fr: 'Atrium collaboratif et apprentissage par projets',
    ar: 'فضاء مشترك للعمل الجماعي والتعلم النشيط',
  },
];

export const Modals: React.FC<ModalsProps> = ({
  modal,
  lang,
  onClose,
  onSwitchModal,
}) => {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [copied, setCopied] = useState(false);
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(GRADE_OPTIONS[0].value);
  const [message, setMessage] = useState('');

  if (modal.type === 'none') return null;

  const pole =
    modal.type === 'pole'
      ? SCHOOL_POLES.find((p) => p.id === modal.id) || SCHOOL_POLES[0]
      : null;

  const newsItem =
    modal.type === 'news'
      ? NEWS_ITEMS.find((n) => n.id === modal.id) || NEWS_ITEMS[0]
      : null;

  const handleClose = () => {
    setFormState('idle');
    setCopied(false);
    onClose();
  };

  const formattedMessageText = `Demande d'inscription — Fajr AlBayan Kairouan\nParent : ${parentName}\nEmail : ${parentEmail}\nTéléphone : ${phone}\nNiveau : ${grade}\nMessage : ${message || 'Visite & pré-inscription'}`;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Pré-inscription Fajr AlBayan] ${grade} — ${parentName}`
    );
    const body = encodeURIComponent(formattedMessageText);
    return `mailto:${SCHOOL_META.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleSubmitEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');

    try {
      // Option 1: Instant delivery via Web3Forms if configured in .env
      if (SCHOOL_META.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: SCHOOL_META.web3FormsKey,
            subject: `Pré-inscription Fajr AlBayan — ${parentName} (${grade})`,
            from_name: parentName,
            email: parentEmail,
            phone,
            niveau: grade,
            message: message || 'Demande de pré-inscription et visite du campus.',
          }),
        });
        const data = await res.json();
        if (res.ok && data?.success === true) {
          setFormState('sent');
          return;
        }
      }

      // Option 2: FormSubmit AJAX relay (verify real JSON success flag — FormSubmit returns HTTP 200 even when activation is needed)
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SCHOOL_META.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: parentName,
            email: parentEmail,
            phone,
            niveau: grade,
            message: message || 'Demande de pré-inscription et visite du campus.',
            _subject: `Pré-inscription Fajr AlBayan — ${parentName} (${grade})`,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );

      const data = await res.json();
      if (res.ok && (data?.success === true || data?.success === 'true')) {
        setFormState('sent');
      } else {
        setFormState('fallback');
      }
    } catch {
      setFormState('fallback');
    }
  };

  return (
    <div
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[700] flex items-center justify-center p-3 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#181A1E]/55 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[88dvh] bg-white text-[#181A1E] rounded-[34px] shadow-2xl overflow-hidden flex flex-col">
        <div
          data-lenis-prevent
          className="custom-scroll overflow-y-auto overscroll-contain p-6 sm:p-10 relative"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label={lang === 'fr' ? 'Fermer' : 'إغلاق'}
            className="sticky top-0 float-end w-10 h-10 rounded-full bg-[#EEF2F6] hover:bg-[#181A1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer z-20"
          >
            <X className="w-4 h-4" />
          </button>

          {/* POLE DETAIL MODAL */}
          {pole && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pe-12">
                <PoleShieldEmblem
                  primary={pole.accentPrimary}
                  secondary={pole.accentSecondary}
                  size={40}
                />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7F88A4]">
                    {pole.subtitle[lang]}
                  </span>
                  <h2 className="heading-lg text-[#181A1E] mt-0.5">
                    {pole.title[lang].replace('\n', ' · ')}
                  </h2>
                </div>
              </div>

              <div className="aspect-16/9 rounded-3xl overflow-hidden bg-[#EEF2F6]">
                <img
                  src={pole.image}
                  alt={pole.title[lang]}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: pole.imagePosition || 'center center' }}
                />
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#22252B]">
                {pole.description[lang]}
              </p>

              <div className="bg-[#EEF2F6] rounded-3xl p-5 sm:p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-3">
                  {lang === 'fr'
                    ? 'Axes pédagogiques clés'
                    : 'المحاور البيداغوجية الأساسية'}
                </div>
                <ul className="grid sm:grid-cols-3 gap-3">
                  {pole.highlights[lang].map((hl) => (
                    <li
                      key={hl}
                      className="bg-white rounded-2xl p-3.5 text-sm font-semibold text-[#181A1E] flex items-start gap-2"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: pole.accentPrimary }}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <PillButton
                  variant="navy"
                  size="large"
                  label={
                    lang === 'fr'
                      ? 'Pré-inscrire mon enfant'
                      : 'طلب تسجيل التلميذ'
                  }
                  onClick={() => onSwitchModal({ type: 'enroll' })}
                />
              </div>
            </div>
          )}

          {/* NEWS / EVENT MODAL */}
          {newsItem && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#7F88A4] pe-12">
                <span className="px-3 py-1 rounded-full bg-[#EEF2F6] text-[#181A1E]">
                  {newsItem.category[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {newsItem.date[lang]}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-[#181A1E]">
                {newsItem.title[lang]}
              </h2>

              <div className="aspect-16/10 rounded-3xl overflow-hidden bg-[#EEF2F6]">
                <img
                  src={newsItem.image}
                  alt={newsItem.title[lang]}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: newsItem.imagePosition || 'center' }}
                />
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#22252B]">
                {newsItem.fullText[lang]}
              </p>

              <div className="flex items-center gap-2 text-sm font-medium text-[#44474F] bg-[#EEF2F6] rounded-2xl p-4">
                <MapPin className="w-4 h-4 shrink-0 text-[#0F2B5B]" />
                <span>{newsItem.location[lang]}</span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <PillButton
                  variant="navy"
                  size="large"
                  label={
                    lang === 'fr'
                      ? 'Voir l’événement sur Facebook'
                      : 'عرض الفعالية على فيسبوك'
                  }
                  iconType="external"
                  href={newsItem.fbUrl}
                  target="_blank"
                />
              </div>
            </div>
          )}

          {/* ABOUT / VISION MODAL */}
          {modal.type === 'about' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 pe-12">
                <FajrCrestLogo className="w-20 shrink-0" showText={false} />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#7F88A4]">
                    {SCHOOL_META.governorateFr}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-4xl text-[#181A1E]">
                    {lang === 'fr' ? SCHOOL_META.nameFr : SCHOOL_META.nameAr}
                  </h2>
                  <div className="text-sm font-medium text-[#7F88A4]">
                    {lang === 'fr' ? SCHOOL_META.nameAr : SCHOOL_META.nameFr}
                  </div>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#22252B]">
                {lang === 'fr'
                  ? 'Implantée Rue Ibn Al Jazar au cœur de Kairouan, l’École Primaire Privée Fajr AlBayan place « l’excellence au service de nos enfants » au centre de chaque journée. De l’année préparatoire jusqu’à la 6e année de base (Prépa Sixième), nous appliquons le programme officiel tunisien enrichi d’une ouverture trilingue avec l’Alliance Française Kairouan et le centre MEDEX.'
                  : 'تقع المدرسة الابتدائية الخاصة فجر البيان بنهج ابن الجزار في قلب القيروان، وتضع شعار « التميّز في خدمة أبنائنا » في صميم رسالتها التربوية. من السنة التحضيرية إلى السنة السادسة أساسي (التأهيل للسيزيام)، نُطبّق البرامج الوطنية التونسية معزّزة بالانفتاح اللغوي بالشراكة مع المعهد الفرنسي بالقيروان ومركز MEDEX.'}
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="rounded-3xl bg-[#EEF2F6] p-5">
                  <div className="text-2xl font-bold text-[#0F2B5B]">1,4 K+</div>
                  <div className="text-xs font-medium text-[#44474F] mt-1">
                    {lang === 'fr'
                      ? 'Abonnés & familles engagées'
                      : 'متابع وعائلة شريكة'}
                  </div>
                </div>
                <div className="rounded-3xl bg-[#EEF2F6] p-5">
                  <div className="text-2xl font-bold text-[#0F2B5B]">AFK & MEDEX</div>
                  <div className="text-xs font-medium text-[#44474F] mt-1">
                    {lang === 'fr'
                      ? 'Partenaires linguistiques officiels'
                      : 'شراكة لغوية متميزة'}
                  </div>
                </div>
                <div className="rounded-3xl bg-[#EEF2F6] p-5">
                  <div className="text-2xl font-bold text-[#0F2B5B]">MR Sécurité</div>
                  <div className="text-xs font-medium text-[#44474F] mt-1">
                    {lang === 'fr'
                      ? 'Accueil & campus sécurisés'
                      : 'بيئة مدرسية آمنة ومحروسة'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <PillButton
                  variant="navy"
                  size="large"
                  label={
                    lang === 'fr'
                      ? 'Prendre rendez-vous / Inscriptions'
                      : 'حجز موعد للتسجيل'
                  }
                  onClick={() => onSwitchModal({ type: 'enroll' })}
                />
                <PillButton
                  variant="grey"
                  size="large"
                  label={lang === 'fr' ? 'Facebook' : 'فيسبوك'}
                  iconType="external"
                  href={SCHOOL_META.facebookUrl}
                  target="_blank"
                />
              </div>
            </div>
          )}

          {/* EXPERIENCE GALLERY MODAL */}
          {modal.type === 'experience' && (
            <div className="space-y-6">
              <div className="pe-12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7F88A4]">
                  {lang === 'fr'
                    ? 'Visite immersive · Kairouan'
                    : 'جولة افتراضية · القيروان'}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#181A1E] mt-1">
                  {lang === 'fr'
                    ? 'L’expérience Fajr AlBayan en images'
                    : 'تجربة فجر البيان بالصور'}
                </h2>
              </div>

              <div className="relative aspect-16/9 rounded-3xl overflow-hidden bg-[#181A1E]">
                <img
                  src={GALLERY_FRAMES[galleryIdx].src}
                  alt={GALLERY_FRAMES[galleryIdx][lang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#181A1E]/85 via-[#181A1E]/40 to-transparent text-white flex items-center justify-between gap-4">
                  <p className="text-sm sm:text-base font-medium">
                    {GALLERY_FRAMES[galleryIdx][lang]}
                  </p>
                  <span className="text-xs font-bold opacity-75 shrink-0">
                    {galleryIdx + 1} / {GALLERY_FRAMES.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {GALLERY_FRAMES.map((frame, idx) => (
                  <button
                    key={frame.src}
                    type="button"
                    onClick={() => setGalleryIdx(idx)}
                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === galleryIdx
                        ? 'border-[#0F2B5B] scale-95'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={frame.src}
                      alt={frame[lang]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ENROLL / CONTACT MODAL */}
          {modal.type === 'enroll' && (
            <div className="space-y-6">
              <div className="pe-12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7F88A4]">
                  {lang === 'fr'
                    ? 'Rue Ibn Al Jazar, 3100 Kairouan'
                    : 'نهج ابن الجزار، 3100 القيروان'}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#181A1E] mt-1">
                  {lang === 'fr'
                    ? 'Pré-inscription & Visite du campus'
                    : 'التسجيل الأوّلي وزيارة المدرسة'}
                </h2>
              </div>

              {formState === 'sent' ? (
                <div className="bg-[#EEF2F6] rounded-[28px] p-6 sm:p-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#036F47] mx-auto" />
                  <h3 className="font-serif text-2xl font-medium text-[#181A1E]">
                    {lang === 'fr'
                      ? 'Demande transmise à l’école !'
                      : 'تم إرسال طلبكم إلى إدارة المدرسة!'}
                  </h3>
                  <p className="text-sm text-[#44474F] max-w-md mx-auto">
                    {lang === 'fr'
                      ? `Votre message pour ${grade} a bien été envoyé à ${SCHOOL_META.email}. Notre direction à Kairouan vous répondra très rapidement.`
                      : `تم إرسال طلبكم (${grade}) إلى البريد الإلكتروني ${SCHOOL_META.email}. سيتواصل معكم فريقنا بالقيروان في أقرب وقت.`}
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <PillButton
                      variant="navy"
                      size="default"
                      label={lang === 'fr' ? 'Messagerie Facebook' : 'رسائل فيسبوك'}
                      iconType="external"
                      href={SCHOOL_META.facebookMessengerUrl}
                      target="_blank"
                    />
                  </div>
                </div>
              ) : formState === 'fallback' ? (
                <div className="bg-[#EEF2F6] rounded-[28px] p-6 sm:p-8 text-center space-y-4">
                  <AlertCircle className="w-11 h-11 text-[#DDA00C] mx-auto" />
                  <h3 className="font-serif text-2xl font-medium text-[#181A1E]">
                    {lang === 'fr'
                      ? 'Finalisez l’envoi directement'
                      : 'أتمّوا الإرسال مباشرة'}
                  </h3>
                  <p className="text-sm text-[#44474F] max-w-md mx-auto">
                    {lang === 'fr'
                      ? `L'envoi direct nécessite l'activation de la boîte e-mail de l'école (${SCHOOL_META.email}). Envoyez votre demande prête en un clic par votre messagerie ou via Facebook :`
                      : `يتطلّب الإرسال التلقائي تفعيل البريد الرسمي للمدرسة (${SCHOOL_META.email}). يمكنكم إرسال الطلب فوراً عبر بريدكم أو عبر رسائل فيسبوك:`}
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <PillButton
                      variant="navy"
                      size="large"
                      label={
                        lang === 'fr'
                          ? 'Ouvrir ma messagerie'
                          : 'إرسال عبر البريد الإلكتروني'
                      }
                      customIcon={<Mail className="w-4 h-4" />}
                      href={buildMailtoHref()}
                    />
                    <PillButton
                      variant="default"
                      size="large"
                      label={lang === 'fr' ? 'Messagerie Facebook' : 'رسائل فيسبوك'}
                      iconType="external"
                      href={SCHOOL_META.facebookMessengerUrl}
                      target="_blank"
                    />
                    <button
                      type="button"
                      onClick={handleCopyDetails}
                      className="h-[50px] px-5 rounded-[20px] bg-white hover:bg-[#181A1E] hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      <span>
                        {copied
                          ? lang === 'fr'
                            ? 'Copié !'
                            : 'تم النسخ!'
                          : lang === 'fr'
                            ? 'Copier la demande'
                            : 'نسخ الطلب'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitEnrollment} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-1.5">
                        {lang === 'fr' ? 'Nom du parent / tuteur' : 'اسم الوليّ'}
                      </label>
                      <input
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder={
                          lang === 'fr' ? 'Ex : Amine Ben Ali' : 'مثال: أمين بن علي'
                        }
                        className="w-full rounded-[20px] bg-[#EEF2F6] px-4 py-3.5 text-sm font-medium outline-none border-2 border-transparent focus:bg-white focus:border-[#181A1E] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-1.5">
                        {lang === 'fr' ? 'Téléphone' : 'رقم الهاتف'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+216 ..."
                        className="w-full rounded-[20px] bg-[#EEF2F6] px-4 py-3.5 text-sm font-medium outline-none border-2 border-transparent focus:bg-white focus:border-[#181A1E] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-1.5">
                        {lang === 'fr' ? 'Votre adresse e-mail' : 'البريد الإلكتروني'}
                      </label>
                      <input
                        type="email"
                        required
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder="nom@exemple.tn"
                        className="w-full rounded-[20px] bg-[#EEF2F6] px-4 py-3.5 text-sm font-medium outline-none border-2 border-transparent focus:bg-white focus:border-[#181A1E] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-1.5">
                        {lang === 'fr' ? 'Niveau souhaité' : 'المستوى الدراسي'}
                      </label>
                      <CustomSelect
                        value={grade}
                        onChange={setGrade}
                        options={GRADE_OPTIONS}
                        lang={lang}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#7F88A4] mb-1.5">
                      {lang === 'fr' ? 'Message (facultatif)' : 'رسالة (اختياري)'}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'fr'
                          ? 'Précisez vos disponibilités pour visiter le campus...'
                          : 'حدّدوا أوقاتكم المناسبة لزيارة المدرسة...'
                      }
                      className="w-full rounded-[20px] bg-[#EEF2F6] px-4 py-3 text-sm font-medium outline-none border-2 border-transparent focus:bg-white focus:border-[#181A1E] transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#7F88A4]">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 text-[#0F2B5B] hover:underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{SCHOOL_META.email}</span>
                      </a>
                      <a
                        href={SCHOOL_META.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F2B5B] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{lang === 'fr' ? 'Facebook' : 'فيسبوك'}</span>
                      </a>
                    </div>

                    <button
                      type="submit"
                      disabled={formState === 'sending'}
                      className="c-button -navy -large px-8 font-semibold cursor-pointer disabled:opacity-60"
                    >
                      <span className="c-button_label gap-2">
                        {formState === 'sending' && (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        )}
                        {formState === 'sending'
                          ? lang === 'fr'
                            ? 'Envoi en cours...'
                            : 'جاري الإرسال...'
                          : lang === 'fr'
                            ? 'Envoyer la demande'
                            : 'إرسال الطلب'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
