import { useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';

import { cn } from '@/utils/cn';

const ease = [0.22, 1, 0.36, 1];

/* Letters fade in from a blur, word by word so lines still wrap naturally. */
export const BlurText = ({
  text,
  as: Tag = 'span',
  className,
  delay = 0,
  stagger = 0.025,
}) => {
  const words = text.split(' ');
  let count = 0;
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <span
          key={w}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map(char => {
            const i = count++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, filter: 'blur(14px)', y: '0.12em' }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, delay: delay + i * stagger, ease }}
              >
                {char}
              </motion.span>
            );
          })}
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
};

/* Simple fade-up for blocks of content. */
export const Reveal = ({ children, className, delay = 0, as = 'div' }) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Comp>
  );
};

export const SectionTitle = ({ children, className }) => (
  <BlurText
    as="h2"
    text={children}
    className={cn(
      'font-Satoshi font-medium text-[2.75rem] md:text-[3.85rem] leading-[1.1] tracking-[-0.02em] mb-10 md:mb-14',
      className,
    )}
  />
);

export const Arrow = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    className={cn('w-4 h-4', className)}
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const PillButton = ({ href, children, variant = 'outline', ...rest }) => (
  <a
    href={href}
    {...rest}
    className={cn(
      'inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-lg font-Satoshi font-medium transition-colors duration-300',
      variant === 'outline' &&
        'border border-black hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black',
      variant === 'ghost' && 'px-2 hover:opacity-60',
    )}
  >
    {children}
  </a>
);

/* A bordered row: title | meta | date/arrow — the backbone of the layout.
   With `fill`, the row floods black (white on dark pages) on hover. */
export const Row = ({
  title,
  meta,
  date,
  description,
  href,
  fill = false,
  onEnter,
  onLeave,
}) => {
  const Comp = href ? 'a' : 'div';
  const muted = 'opacity-55';
  return (
    <Comp
      href={href}
      target={href && !href.startsWith('mailto') ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cn(
        'group relative isolate grid grid-cols-12 items-center gap-x-4 gap-y-1 py-6 md:py-7 border-t border-black/10 dark:border-white/15 last:border-b font-Satoshi',
        href && 'cursor-pointer',
        fill &&
          'transition-[padding,color] duration-500 ease-out md:hover:px-5 hover:text-white dark:hover:text-black',
      )}
    >
      {fill && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black dark:bg-white [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-500 ease-out group-hover:[clip-path:inset(0_0_0_0)]"
        />
      )}
      <span
        className={cn(
          'col-span-11 md:col-span-4 text-base md:text-lg font-medium transition-transform duration-500',
          href && !fill && 'group-hover:translate-x-2',
        )}
      >
        {title}
      </span>
      <span className={cn('col-span-12 md:col-span-5 order-3 md:order-none text-sm md:text-base', muted)}>
        {meta}
      </span>
      <span className={cn('hidden md:block md:col-span-2 text-sm md:text-base', muted)}>
        {date}
      </span>
      <span className="col-span-1 flex justify-end">
        {href && (
          <Arrow className="transition-transform duration-500 group-hover:rotate-45" />
        )}
      </span>
      {date && (
        <span className="md:hidden col-span-12 order-4 text-sm opacity-40">
          {date}
        </span>
      )}
      {description && (
        <p className="col-span-12 md:col-start-5 md:col-span-7 order-5 md:order-none mt-3 text-sm md:text-base leading-[1.6] opacity-70 max-w-[42rem]">
          {description}
        </p>
      )}
    </Comp>
  );
};

export const RowList = ({ items }) => (
  <Reveal>
    {items.map((item, i) => (
      <Row key={`${item.title}-${i}`} {...item} />
    ))}
  </Reveal>
);

/* Project rows that flood on hover, with a preview popping up mid-screen. */
export const ProjectList = ({ items }) => {
  const [active, setActive] = useState(null);

  return (
    <div className="relative">
      <Reveal>
        {items.map((item, i) => (
          <Row
            key={`${item.title}-${i}`}
            title={item.title}
            meta={item.meta}
            date={String(i + 1).padStart(2, '0')}
            href={item.href}
            fill
            onEnter={() => setActive(item)}
            onLeave={() => setActive(null)}
          />
        ))}
      </Reveal>
      <AnimatePresence>
        {active?.image && (
          <motion.div
            key={active.image}
            initial={{ opacity: 0, scale: 0.6, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
            transition={{ duration: 0.45, ease }}
            className="pointer-events-none fixed left-1/2 top-1/2 z-40 hidden md:block w-[26rem] -ml-[13rem] -mt-[9.75rem] aspect-[4/3] overflow-hidden rounded-md border-[6px] border-black dark:border-white shadow-2xl"
          >
            <img src={active.image} alt="" className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* Floating pill navigation at the bottom of the screen. */
const navItems = [
  { to: '/', label: 'Home' },
  { to: '/dev', label: 'Developer' },
  { to: '/creator', label: 'Creator' },
];

export const PillNav = () => {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 rounded-full p-1 bg-neutral-200/80 dark:bg-neutral-800/80 backdrop-blur-md font-Satoshi text-sm md:text-lg">
        {navItems.map(item => {
          const isActive = pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'relative rounded-full px-4 py-2 md:px-5 md:py-2.5 transition-colors duration-300',
                isActive
                  ? 'text-white dark:text-black'
                  : 'text-black dark:text-white hover:opacity-60',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="pill"
                  className="absolute inset-0 rounded-full bg-black dark:bg-white"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
