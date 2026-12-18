import { useEffect, useRef, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

import { cn } from '@/utils/cn';

import { Arrow, Reveal } from './index';

const ease = [0.22, 1, 0.36, 1];

/* Full-screen overlay used for films and flyers. Closes on click or Esc. */
const Lightbox = ({ item, onClose, children }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-6 text-white text-sm font-Satoshi hover:opacity-60"
          >
            Close ✕
          </button>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            onClick={e => e.stopPropagation()}
            className="max-w-6xl w-full flex justify-center"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Placeholder = ({ label, className }) => (
  <div
    className={cn(
      'absolute inset-0 flex items-end p-5 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black',
      className,
    )}
  >
    <span className="text-white/30 text-sm">{label}</span>
  </div>
);

/* ---------- Drone & travel films ---------- */

const ytThumb = id => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

const FilmCard = ({ film, index, onOpen, featured }) => {
  const videoRef = useRef(null);
  const playable = film.youtubeId || film.video;
  const poster = film.poster || (film.youtubeId && ytThumb(film.youtubeId));

  const handleClick = e => {
    if (playable) {
      e.preventDefault();
      onOpen(film);
    }
  };

  const Comp = film.href || playable ? 'a' : 'div';

  return (
    <Comp
      href={film.href || '#'}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onMouseEnter={() => videoRef.current?.play()}
      onMouseLeave={() => videoRef.current?.pause()}
      className={cn('group block', featured && 'md:col-span-2')}
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-md bg-neutral-900',
          featured ? 'aspect-video md:aspect-[21/9]' : 'aspect-video',
        )}
      >
        {film.video ? (
          <video
            ref={videoRef}
            src={film.video}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
          />
        ) : poster ? (
          <img
            src={poster}
            alt={film.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
          />
        ) : (
          <Placeholder label="Add footage in content.js" />
        )}

        {/* Play badge */}
        <span className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/50 backdrop-blur px-3 py-1.5 text-xs text-white">
          <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          {film.duration || film.platform || 'Film'}
        </span>
        <span className="absolute top-4 right-4 text-xs text-white/70">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex justify-between items-start gap-4 pt-4">
        <div>
          <p className="text-lg font-medium transition-transform duration-500 group-hover:translate-x-1">
            {film.title}
          </p>
          <p className="text-sm text-black/55 dark:text-white/55">{film.meta}</p>
        </div>
        <Arrow className="mt-1.5 transition-transform duration-500 group-hover:rotate-45" />
      </div>
    </Comp>
  );
};

export const FilmGrid = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <>
      <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
        {items.map((film, i) => (
          <FilmCard
            key={film.title + i}
            film={film}
            index={i}
            featured={i === 0}
            onOpen={setOpen}
          />
        ))}
      </Reveal>
      <Lightbox item={open} onClose={() => setOpen(null)}>
        {open?.youtubeId ? (
          <iframe
            className="w-full aspect-video rounded-md"
            src={`https://www.youtube.com/embed/${open.youtubeId}?autoplay=1&rel=0`}
            title={open.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : open?.video ? (
          <video
            src={open.video}
            controls
            autoPlay
            className="w-full max-h-[85vh] rounded-md bg-black"
          />
        ) : null}
      </Lightbox>
    </>
  );
};

/* ---------- Flyer designs ---------- */

export const FlyerGallery = ({ items }) => {
  const [open, setOpen] = useState(null);
  return (
    <>
      <Reveal className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6">
        {items.map((flyer, i) => (
          <button
            key={flyer.title + i}
            onClick={() => flyer.image && setOpen(flyer)}
            className="group mb-4 md:mb-6 block w-full break-inside-avoid text-left"
          >
            <div
              className={cn(
                'relative overflow-hidden rounded-md bg-neutral-900',
                !flyer.image && 'aspect-[4/5]',
              )}
            >
              {flyer.image ? (
                <img
                  src={flyer.image}
                  alt={flyer.title}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-[1.2s] group-hover:scale-105"
                />
              ) : (
                <Placeholder label="Add flyer image" />
              )}
            </div>
            <p className="pt-3 text-base font-medium">{flyer.title}</p>
            <p className="text-sm text-black/55 dark:text-white/55">{flyer.meta}</p>
          </button>
        ))}
      </Reveal>
      <Lightbox item={open} onClose={() => setOpen(null)}>
        {open && (
          <img
            src={open.image}
            alt={open.title}
            className="max-h-[85vh] w-auto rounded-md"
          />
        )}
      </Lightbox>
    </>
  );
};

/* ---------- Social profiles ---------- */

export const SocialGrid = ({ items }) => (
  <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/10 dark:border-white/15">
    {items.map(s => (
      <a
        key={s.label}
        href={s.href || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-col justify-between min-h-[13rem] p-6 border-b border-r border-black/10 dark:border-white/15 overflow-hidden"
      >
        <span className="absolute inset-0 bg-black dark:bg-white origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
        <div className="relative flex justify-between items-start transition-colors duration-500 group-hover:text-white dark:group-hover:text-black">
          <span className="text-sm text-current opacity-55">{s.meta}</span>
          <Arrow className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
        </div>
        <div className="relative transition-colors duration-500 group-hover:text-white dark:group-hover:text-black">
          <p className="text-[2rem] md:text-[2.4rem] leading-none tracking-[-0.02em] font-medium">
            {s.label}
          </p>
          <p className="mt-2 text-base opacity-70">{s.handle}</p>
        </div>
      </a>
    ))}
  </Reveal>
);
