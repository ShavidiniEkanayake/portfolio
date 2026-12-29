import { useEffect, useRef, useState } from 'react';

import {
  motion,
  useMotionValueEvent,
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
    <div ref={ref} className="overflow-x-clip py-10">
      <motion.h2
        style={{ opacity }}
        className="flex justify-between px-6 text-[7.6vw] leading-[0.9] tracking-[-0.04em] font-medium uppercase whitespace-nowrap"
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

/* ---------- Showcase: images scroll past beside text that stays in place ---------- */

const linkProps = item =>
  item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {};

const ShowcaseTitle = ({ item, className }) => {
  const Comp = item.href ? 'a' : 'div';
  const words = item.title.split(' ');
  const lastWord = words.pop();
  return (
    <Comp {...linkProps(item)} className={cn('group block', className)}>
      <span className="block text-[1.4rem] md:text-[1.9rem] leading-[1.15] tracking-[-0.02em] font-medium">
        {words.join(' ')}{' '}
        {/* keeps the arrow on the same line as the last word */}
        <span className="whitespace-nowrap">
          {lastWord}
          {item.href && (
            <span className="inline-block ml-2 transition-transform duration-500 group-hover:rotate-45">
              ↗
            </span>
          )}
        </span>
      </span>
      <span className="block mt-2 text-sm md:text-base text-black/55 dark:text-white/55">
        {item.meta}
      </span>
    </Comp>
  );
};

const ShowcaseImage = ({ item, onActive }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.88, 1]);
  const Comp = item.href ? motion.a : motion.div;

  return (
    // Becomes the active project while it crosses the middle of the screen
    <motion.div ref={ref} onViewportEnter={onActive} viewport={{ margin: '-49% 0px -49% 0px' }}>
      <Comp
        {...linkProps(item)}
        style={{ scale }}
        className="block overflow-hidden rounded-xl ring-1 ring-black/10 dark:ring-white/15"
      >
        <img src={item.image} alt={item.title} className="block w-full h-auto" />
      </Comp>
      <ShowcaseTitle item={item} className="lg:hidden mt-4" />
    </motion.div>
  );
};

/* Phones and tablets: the section holds still and scrolling swaps the projects
   one at a time. Screens too short to fit it (a phone on its side) get the list. */
const PinnedShowcase = ({ items, children, action }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v =>
    setActive(Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)))),
  );

  return (
    <section
      ref={ref}
      className="hidden [@media(max-width:1023px)_and_(min-height:600px)]:block mt-12"
      style={{ height: `${100 + items.length * 60}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden px-6 pt-8 pb-28 flex flex-col justify-center">
        {children}
        <div className="relative mt-8 h-[min(60vw,42svh)]">
          {items.map((item, i) => {
            const Comp = item.href ? motion.a : motion.div;
            const shown = i === active;
            return (
              <Comp
                key={item.title}
                {...linkProps(item)}
                aria-hidden={!shown}
                tabIndex={shown ? undefined : -1}
                className={cn(
                  'absolute inset-0 flex items-end',
                  !shown && 'pointer-events-none',
                )}
                initial={false}
                animate={{
                  opacity: shown ? 1 : 0,
                  y: shown ? '0%' : i < active ? '-35%' : '35%',
                  scale: shown ? 1 : 0.92,
                }}
                transition={{ duration: 0.6, ease: easeOut }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="block max-w-full max-h-full rounded-xl ring-1 ring-black/10 dark:ring-white/15"
                />
              </Comp>
            );
          })}
        </div>
        <motion.div
          key={active}
          className="mt-5 min-h-[5.5rem]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          <ShowcaseTitle item={items[active]} />
        </motion.div>
        <div className="mt-3">{action}</div>
      </div>
    </section>
  );
};

export const ScrollShowcase = props => (
  <>
    <PinnedShowcase {...props} />
    <SideBySideShowcase {...props} />
  </>
);

const SideBySideShowcase = ({ items, children, action }) => {
  const [active, setActive] = useState(0);

  return (
    <section className="[@media(max-width:1023px)_and_(min-height:600px)]:hidden px-6 pt-28 md:pt-40 lg:pt-16 lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div className="lg:sticky lg:top-0 lg:h-svh flex flex-col justify-center">
        {children}
        <div className="hidden lg:block mt-12 min-h-[7.5rem]">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut }}
          >
            <ShowcaseTitle item={items[active]} />
          </motion.div>
        </div>
        <div className="mt-8">{action}</div>
      </div>

      <div className="mt-14 lg:mt-0 lg:py-[20svh] flex flex-col gap-14 lg:gap-[14svh]">
        {items.map((item, i) => (
          <ShowcaseImage key={item.title} item={item} onActive={() => setActive(i)} />
        ))}
      </div>
    </section>
  );
};

export { easeOut };
