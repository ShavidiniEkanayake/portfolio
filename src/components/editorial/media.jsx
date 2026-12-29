import { useEffect, useRef, useState } from 'react';

import { cn } from '@/utils/cn';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';

import { Arrow, Reveal, SectionTitle } from './index';

const ease = [0.22, 1, 0.36, 1];

/* Full-screen overlay used for films and flyers. Closes on click or Esc. */
const Lightbox = ({ item, onClose, children }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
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

const FilmCard = ({ film, onOpen, featured }) => {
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
          <svg
            viewBox="0 0 24 24"
            className="w-3 h-3 fill-current"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
          {film.duration || film.platform || 'Film'}
        </span>
      </div>
      <div className="flex justify-between items-start gap-4 pt-4">
        <div>
          <p className="text-lg font-medium transition-transform duration-500 group-hover:translate-x-1">
            {film.title}
          </p>
          <p className="text-sm text-black/55 dark:text-white/55">
            {film.meta}
          </p>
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

/* Flyers fanned out like a hand of cards. Drag, swipe, use the arrows or click
   a side card to bring it forward; click the front card to open it. */
export const FlyerGallery = ({ items, title }) => {
  const [open, setOpen] = useState(null);
  const [index, setIndex] = useState(0);
  const dragged = useRef(false);
  const track = useRef(null);
  const n = items.length;
  const active = items[index];
  const coverOf = flyer => flyer.cover || flyer.image;

  // The section is taller than the screen and its content sticks, so scrolling
  // through it turns the fan. Arrows, drags and clicks just move the scroll.
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setIndex(Math.round(v * (n - 1))));

  const goTo = i => {
    const el = track.current;
    const target = Math.min(n - 1, Math.max(0, i));
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + (target / Math.max(n - 1, 1)) * (el.offsetHeight - window.innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y });
  };
  const step = d => goTo(index + d);

  const offsetOf = i => {
    let o = i - index;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  const arrowButton =
    'flex shrink-0 items-center justify-center w-11 h-11 transition-opacity duration-300 hover:opacity-50 disabled:opacity-20';

  return (
    <>
      <div ref={track} className="-mx-6" style={{ height: `${100 + (n - 1) * 60}svh` }}>
        <div className="sticky top-0 h-svh pt-12 md:pt-14 overflow-x-clip select-none">
          <SectionTitle className="relative z-10 px-6 mb-[10svh] md:mb-4">{title}</SectionTitle>
          {/* glow picked up from the front flyer */}
          <AnimatePresence>
            {coverOf(active) && (
              <motion.img
                key={coverOf(active)}
                src={coverOf(active)}
                alt=""
                aria-hidden="true"
                className="absolute left-1/2 top-0 w-[70%] h-[85%] -ml-[35%] object-cover blur-[90px] pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.35 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
              />
            )}
          </AnimatePresence>

          <motion.div
            className="relative h-[calc(min(24rem,58vw,42svh)*1.32)] cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) step(1);
              else if (info.offset.x > 40) step(-1);
              // the click fired by this release must not open a flyer
              setTimeout(() => {
                dragged.current = false;
              }, 0);
            }}
          >
            {items.map((flyer, i) => {
              const o = offsetOf(i);
              const abs = Math.abs(o);
              return (
                <motion.button
                  key={flyer.title + i}
                  aria-label={
                    o === 0 ? `Open ${flyer.title}` : `Show ${flyer.title}`
                  }
                  tabIndex={o === 0 ? 0 : -1}
                  onClick={() => {
                    if (dragged.current) return;
                    if (o !== 0) goTo(i);
                    else if (flyer.image) setOpen(flyer);
                  }}
                  className="absolute left-1/2 top-[5%] w-[min(24rem,58vw,42svh)] -ml-[min(12rem,29vw,21svh)] aspect-[1856/2000] overflow-hidden rounded-lg bg-neutral-900 shadow-2xl"
                  style={{ transformOrigin: '50% 300%' }}
                  initial={false}
                  animate={{
                    rotate: o * 16,
                    scale: o === 0 ? 1 : 0.94,
                    opacity: abs > 2 ? 0 : 1,
                    zIndex: 10 - abs,
                  }}
                  whileHover={o === 0 ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.9, ease, zIndex: { duration: 0 } }}
                >
                  {coverOf(flyer) ? (
                    <img
                      src={coverOf(flyer)}
                      alt={flyer.title}
                      draggable={false}
                      className={cn(
                        'absolute inset-0 w-full h-full object-cover pointer-events-none transition-[filter] duration-700',
                        o !== 0 && 'grayscale brightness-50',
                      )}
                    />
                  ) : (
                    <Placeholder label="Add flyer image" />
                  )}
                </motion.button>
              );
            })}
          </motion.div>

          <div className="relative z-20 flex items-center justify-between md:justify-center gap-2 md:gap-0 px-6">
            <button
              aria-label="Previous flyer"
              onClick={() => step(-1)}
              disabled={index === 0}
              className={arrowButton}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <div className="flex-1 md:flex-none md:w-[26rem] min-h-[5.5rem] flex flex-col justify-center text-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xl md:text-3xl font-medium tracking-tight">
                    {active.title}
                  </p>
                  <p className="pt-1 text-sm md:text-base text-black/55 dark:text-white/55">
                    {active.meta}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              aria-label="Next flyer"
              onClick={() => step(1)}
              disabled={index === n - 1}
              className={arrowButton}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <Lightbox item={open} onClose={() => setOpen(null)}>
        {open && (
          <div className="flex flex-col items-center gap-4">
            <img
              src={open.image}
              alt={open.title}
              className="max-h-[80vh] w-auto rounded-md"
            />
            {open.href && (
              <a
                href={open.href}
                target="_blank"
                rel="noreferrer"
                className="text-white text-sm font-Satoshi underline underline-offset-4 hover:opacity-60"
              >
                View in Figma ↗
              </a>
            )}
          </div>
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
