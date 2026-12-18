import { useEffect, useRef, useState } from 'react';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';

import { cn } from '@/utils/cn';

export const ease = [0.76, 0, 0.24, 1];
const easeOut = [0.22, 1, 0.36, 1];

/* ---------- Smooth scroll (Lenis) ---------- */

export const getLenis = () => window.__lenis;

export const scrollToTop = () => {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
};

export const SmoothScroll = () => {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = time => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [reduce]);

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return null;
};

/* ---------- Text that rises out of a mask, word by word ---------- */

export const MaskText = ({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.06,
  inView = false,
}) => {
  const words = text.split(' ');
  const anim = inView
    ? { whileInView: { y: '0%' }, viewport: { once: true, amount: 0.6 } }
    : { animate: { y: '0%' } };
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            {...anim}
            transition={{ duration: 1, delay: delay + i * stagger, ease }}
          >
            {word}
            {i < words.length - 1 && ' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

/* ---------- 3D coverflow carousel (auto-plays, drag or click to move) ---------- */

export const Coverflow = ({ items, interval = 3200 }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => setIndex(i => (i + 1) % n), interval);
    return () => clearInterval(t);
  }, [paused, n, interval]);

  if (!n) return null;

  const offsetOf = i => {
    let o = i - index;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  return (
    <div
      className="relative h-[20rem] md:h-[26rem] [perspective:1400px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="absolute inset-0 cursor-grab active:cursor-grabbing [transform-style:preserve-3d]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -40) setIndex(i => (i + 1) % n);
          else if (info.offset.x > 40) setIndex(i => (i - 1 + n) % n);
        }}
      >
        {items.map((item, i) => {
          const o = offsetOf(i);
          const abs = Math.abs(o);
          const isCenter = o === 0;
          return (
            <motion.a
              key={item.title + i}
              href={isCenter ? item.href : undefined}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              onClick={e => {
                if (!isCenter) {
                  e.preventDefault();
                  setIndex(i);
                } else if (!item.href) e.preventDefault();
              }}
              className="absolute left-1/2 top-1/2 w-[min(26rem,68vw)] aspect-[4/3] -ml-[min(13rem,34vw)] -mt-[min(9.75rem,25.5vw)] overflow-hidden rounded-md bg-neutral-900 shadow-2xl"
              animate={{
                x: `${o * 62}%`,
                rotateY: o === 0 ? 0 : o < 0 ? 48 : -48,
                scale: 1 - Math.min(abs, 2) * 0.12,
                opacity: abs > 2 ? 0 : 1,
                zIndex: 10 - abs,
              }}
              transition={{ duration: 0.9, ease }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-700 via-neutral-900 to-black">
                  <span className="text-white/50 text-xl font-Satoshi font-medium">
                    {item.title}
                  </span>
                </div>
              )}
              <motion.div
                animate={{ opacity: isCenter ? 1 : 0 }}
                className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-Satoshi flex justify-between"
              >
                <span className="font-medium">{item.title}</span>
                <span className="opacity-70">{item.meta}</span>
              </motion.div>
            </motion.a>
          );
        })}
      </motion.div>
      {/* dots */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Show item ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              'h-1.5 rounded-full transition-all duration-500 bg-current',
              i === index ? 'w-6 opacity-100' : 'w-1.5 opacity-30',
            )}
          />
        ))}
      </div>
    </div>
  );
};

/* ---------- Giant words that spread across the width as you scroll ---------- */

export const SpreadTitle = ({ words }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end 40%'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const spread = useTransform(p, [0, 1], [0, 1]);
  const xFirst = useTransform(spread, v => `${(1 - v) * 28}%`);
  const xLast = useTransform(spread, v => `${(1 - v) * -28}%`);
  const opacity = useTransform(p, [0, 0.4], [0.15, 1]);

  return (
    <div ref={ref} className="overflow-hidden py-10">
      <motion.h2
        style={{ opacity }}
        className="flex justify-between px-6 text-[13vw] md:text-[10.5vw] leading-[0.9] tracking-[-0.04em] font-medium uppercase whitespace-nowrap"
      >
        {words.map((w, i) => (
          <motion.span
            key={w}
            style={{
              x: i === 0 ? xFirst : i === words.length - 1 ? xLast : 0,
            }}
          >
            {w}
          </motion.span>
        ))}
      </motion.h2>
    </div>
  );
};

/* ---------- Photo card that tilts & rises with scroll ---------- */

export const TiltCard = ({ image, alt, className }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const rotate = useTransform(p, [0, 1], [-16, 14]);
  const y = useTransform(p, [0, 1], ['18%', '-18%']);

  return (
    <motion.div
      ref={ref}
      style={{ rotate, y }}
      className={cn(
        'group relative w-[min(22rem,70vw)] aspect-[3/4] overflow-hidden rounded-md shadow-2xl',
        className,
      )}
    >
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0 group-hover:scale-105"
      />
    </motion.div>
  );
};

/* ---------- Full-screen image that shrinks into its slot on load ---------- */

export const useIntro = (ms = 900) => {
  const reduce = useReducedMotion();
  const [intro, setIntro] = useState(!reduce);
  useEffect(() => {
    if (!intro) return;
    getLenis()?.stop();
    const t = setTimeout(() => {
      setIntro(false);
      getLenis()?.start();
    }, ms);
    return () => clearTimeout(t);
  }, [intro, ms]);
  return intro;
};

export const IntroOverlay = ({ show, layoutId, children }) =>
  show ? (
    <motion.div
      layoutId={layoutId}
      className="fixed inset-0 z-[80] overflow-hidden"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 0.8, ease }}
    >
      {children}
    </motion.div>
  ) : null;

export { easeOut };
