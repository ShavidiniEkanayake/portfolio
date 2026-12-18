import { useEffect } from 'react';

import { motion } from 'framer-motion';

import {
  Coverflow,
  IntroOverlay,
  MaskText,
  SpreadTitle,
  TiltCard,
  ease,
  useIntro,
} from '@/components/motion';
import { Link } from 'react-router-dom';

import {
  Arrow,
  BlurText,
  PillButton,
  PillNav,
  ProjectList,
  Reveal,
  RowList,
  SectionTitle,
} from '@/components/editorial';
import { FilmGrid, FlyerGallery, SocialGrid } from '@/components/editorial/media';
import { profile, sides } from '@/data/content';
import { cn } from '@/utils/cn';

const Section = ({ id, title, children }) => (
  <section id={id} className="px-6 pt-28 md:pt-40">
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
);

export const SidePage = ({ side }) => {
  const data = sides[side];
  const other = side === 'dev' ? sides.creator : sides.dev;
  const isDark = data.theme === 'dark';

  const intro = useIntro(900);
  const heroDelay = 1.15; // text waits for the photo to settle

  const overview = side === 'dev'
    ? data.projects.filter(p => p.image)
    : [
        ...data.films.map(f => ({ title: f.title, meta: f.meta, image: f.poster, href: f.href })),
        ...data.flyers.map(f => ({ title: f.title, meta: f.meta, image: f.image })),
        ...data.projects.filter(p => p.image),
      ];

  const Photo = (
    <motion.img
      layout
      src={profile.photo}
      alt={profile.name}
      className="absolute inset-0 w-full h-full object-cover object-top grayscale transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
    />
  );

  useEffect(() => {
    document.title = `${data.title} — ${profile.name}`;
    document.body.style.backgroundColor = isDark ? '#000' : '#fff';
  }, [data, isDark]);

  return (
    <div className={cn(isDark && 'dark')}>
      <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white font-Satoshi pb-40 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
        {/* Top bar */}
        <header className="flex justify-between items-center px-6 pt-6 text-sm md:text-base">
          <Link to="/" className="font-medium hover:opacity-60 transition-opacity">
            {profile.name}
          </Link>
          <span className="text-black/50 dark:text-white/50">
            {data.index} / {data.role}
          </span>
        </header>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 pt-10 md:pt-16">
          <div className="flex flex-col">
            <MaskText
              as="h1"
              text={data.title.toUpperCase()}
              delay={intro ? heroDelay : 0.2}
              className="text-[3.6rem] sm:text-[5rem] md:text-[6.4rem] leading-none tracking-[-0.02em] font-medium"
            />
            <Reveal delay={heroDelay + 0.2} as="p" className="mt-10 text-lg leading-[1.55] max-w-[30rem]">
              {data.intro}
            </Reveal>
            <Reveal delay={heroDelay + 0.35} className="mt-12 flex items-center gap-6">
              <PillButton href={`mailto:${profile.email}`}>Say Hello</PillButton>
              <Link
                to={other.path}
                className="group inline-flex items-center gap-2 text-base hover:opacity-60 transition-opacity"
              >
                Switch to {other.title}
                <Arrow className="transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>

          <div
            className={cn(
              'relative w-full aspect-[3/4] lg:aspect-auto lg:min-h-[48rem]',
              isDark ? 'bg-neutral-900' : 'bg-neutral-100',
            )}
          >
            {!intro && (
              <motion.div
                layoutId={`hero-photo-${side}`}
                transition={{ layout: { duration: 1.1, ease } }}
                className="group absolute inset-0 overflow-hidden"
              >
                {Photo}
              </motion.div>
            )}
          </div>
        </section>

        <Section id="what" title="What I do">
          <Reveal as="p" className="text-[1.6rem] md:text-[2.1rem] leading-[1.35] tracking-[-0.01em] max-w-[56rem]">
            {data.whatIDo}
          </Reveal>
        </Section>

        {overview.length > 0 && (
          <section className="px-6 pt-28 md:pt-40 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-14 items-center">
            <div>
              <SectionTitle className="mb-6 md:mb-6">Overview</SectionTitle>
              <Reveal as="p" className="text-lg leading-[1.55] max-w-[24rem]">
                {data.overviewText}
              </Reveal>
              <Reveal className="mt-8">
                <PillButton href={side === 'dev' ? '#work' : '#films'}>
                  {side === 'dev' ? 'All projects' : 'Watch the films'}
                </PillButton>
              </Reveal>
            </div>
            <Reveal className="pb-8">
              <Coverflow items={overview} />
            </Reveal>
          </section>
        )}

        {data.films?.length > 0 && (
          <Section id="films" title="Drone & travel films">
            <FilmGrid items={data.films} />
          </Section>
        )}

        {data.flyers?.length > 0 && (
          <Section id="flyers" title="Flyer designs">
            <FlyerGallery items={data.flyers} />
          </Section>
        )}

        {data.socials?.length > 0 && (
          <Section id="follow" title="Follow along">
            <SocialGrid items={data.socials} />
          </Section>
        )}

        <Section id="work" title={isDark ? 'UI design' : 'Selected work'}>
          <ProjectList items={data.projects} />
        </Section>

        <Section id="stack" title={isDark ? 'Toolkit' : 'Stack'}>
          <RowList items={data.stack} />
        </Section>

        <Section id="experience" title="Experience">
          <RowList items={data.experience} />
        </Section>

        {data.community?.length > 0 && (
          <Section id="community" title="Community">
            <RowList items={data.community} />
          </Section>
        )}

        {data.education.length > 0 && (
          <Section id="education" title="Education">
            <RowList items={data.education} />
          </Section>
        )}

        {data.certifications.length > 0 && (
          <Section id="certifications" title="Certifications">
            <RowList items={data.certifications} />
          </Section>
        )}

        {/* Giant spreading title */}
        <div className="pt-32 md:pt-48">
          <SpreadTitle words={data.since} />
        </div>

        {/* Switch side — tilting photo card */}
        <section className="px-6 pt-24 md:pt-32 flex flex-col items-center text-center">
          <MaskText
            as="h2"
            inView
            text={`Explore my ${other.key === 'dev' ? 'developer' : 'creative'} side`}
            className="text-[2.2rem] md:text-[3.85rem] leading-[1.1] tracking-[-0.02em] font-medium"
          />
          <Link to={other.path} className="mt-16 md:mt-24 block">
            <TiltCard image={profile.photo} alt={`${other.title} side`} />
          </Link>
          <Link
            to={other.path}
            className="group mt-16 inline-flex items-center gap-2 text-lg hover:opacity-60 transition-opacity"
          >
            Go to {other.title}
            <Arrow className="transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </section>

        {/* Footer / contact */}
        <footer className="px-6 pt-40">
          <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-4">
            <BlurText
              as="span"
              text="Say Hello"
              className="text-[3.6rem] sm:text-[5rem] md:text-[6.4rem] leading-none tracking-[-0.02em] font-medium"
            />
            <Arrow className="w-10 h-10 md:w-16 md:h-16 transition-transform duration-500 group-hover:rotate-45" />
          </a>
          <div className="mt-16 flex flex-col md:flex-row justify-between gap-4 border-t border-black/10 dark:border-white/15 pt-6 text-sm text-black/55 dark:text-white/55">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <div className="flex gap-6">
              {profile.socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors">
                  {s.label}
                </a>
              ))}
              <a href={`tel:${profile.phone}`} className="hover:text-black dark:hover:text-white transition-colors">
                {profile.phone}
              </a>
            </div>
          </div>
        </footer>

        <PillNav />
      </main>

      <IntroOverlay show={intro} layoutId={`hero-photo-${side}`}>
        <div className="group absolute inset-0">{Photo}</div>
      </IntroOverlay>
    </div>
  );
};
