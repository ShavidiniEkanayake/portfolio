import { useEffect, useState } from 'react';

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { Arrow, BlurText, PillNav } from '@/components/editorial';
import { profile, sides } from '@/data/content';
import { cn } from '@/utils/cn';

const Half = ({ side, hovered, setHovered }) => {
  const isDark = side.theme === 'dark';
  const grow = hovered === null ? 1 : hovered === side.key ? 1.25 : 0.8;

  return (
    <motion.div
      className={cn(isDark && 'dark', 'relative flex min-w-0')}
      initial={{ clipPath: isDark ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
      animate={{ flexGrow: grow, clipPath: 'inset(0% 0% 0% 0%)' }}
      transition={{
        flexGrow: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        clipPath: { duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: isDark ? 0.12 : 0 },
      }}
      style={{ flexBasis: 0 }}
      onMouseEnter={() => setHovered(side.key)}
      onMouseLeave={() => setHovered(null)}
    >
      <Link
        to={side.path}
        className="group flex flex-col justify-between w-full min-h-[50vh] md:min-h-screen px-6 pt-20 pb-28 md:pb-32 bg-white text-black dark:bg-black dark:text-white overflow-hidden"
      >
        <div className="flex justify-between text-sm md:text-base text-black/50 dark:text-white/50">
          <span>
            {side.index} / {side.label}
          </span>
          <span className="hidden lg:inline truncate pl-4">{side.role}</span>
        </div>

        <div>
          <BlurText
            as="h2"
            text={side.title.toUpperCase()}
            delay={isDark ? 0.9 : 0.8}
            className="text-[clamp(2.6rem,12vw,4.5rem)] md:text-[clamp(2.4rem,6vw,6.4rem)] leading-none whitespace-nowrap tracking-[-0.02em] font-medium"
          />
          <p className="mt-6 text-lg leading-[1.5] max-w-[24rem]">
            {side.tagline}
          </p>
          <span className="mt-10 inline-flex items-center gap-3 rounded-full border border-current px-7 py-3.5 text-lg transition-colors duration-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black">
            Enter
            <Arrow className="transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

function Home() {
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    document.title = `${profile.name} — Developer & Creator`;
    document.body.style.backgroundColor = '#fff';
  }, []);

  return (
    <main className="relative font-Satoshi">
      {/* Name across the top, blending over both halves */}
      <header className="pointer-events-none absolute top-0 inset-x-0 z-20 flex justify-between px-6 pt-6 text-sm md:text-base text-white mix-blend-difference">
        <span className="font-medium">{profile.name}</span>
        <span>Developer &amp; Creator</span>
      </header>

      <div className="flex flex-col md:flex-row min-h-screen">
        <Half side={sides.dev} hovered={hovered} setHovered={setHovered} />
        <Half side={sides.creator} hovered={hovered} setHovered={setHovered} />
      </div>

      <PillNav />
    </main>
  );
}

export default Home;
