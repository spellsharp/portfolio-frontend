import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Container, Section } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";
import OrgName from "../../components/misc/OrgName";
import ShaderHero from "../../components/fx/ShaderHero";
import RevealText from "../../components/fx/RevealText";
import Reveal from "../../components/fx/Reveal";
import { profile, research, experience } from "../../content/site";

const heroFacts = [
  "Maitri-Labs, Kochi",
  "2 papers at MICCAI 2026 workshops",
  "Google Summer of Code 2025, DeepChem",
  "Young Indian Cultural Ambassador 2026",
];

const Hero = () => (
  <ShaderHero
    className="min-h-[calc(100svh-72px)]"
    footer={
      <Container className="hero-fade-in w-full pb-8">
        <ul className="grid gap-3 border-t border-rule-soft pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-faint sm:grid-cols-2 lg:grid-cols-4">
          {heroFacts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Container>
    }
  >
    <Container className="flex w-full flex-1 flex-col justify-center py-20">
      <div className="eyebrow mb-6">
        {profile.role} · <OrgName org={profile.org} orgUrl={profile.orgUrl} />
      </div>
      <h1 className="hero-name" aria-label={profile.name}>
        <RevealText text="Shrisharanyan" />
        <RevealText text="Vasu" delay={0.35} className="italic" />
      </h1>

      <div className="hero-fade-in mt-10 max-w-[560px]">
        <p className="text-lg leading-relaxed text-muted md:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2 text-[15px] text-accent transition-colors hover:bg-accent hover:text-bg"
          >
            Selected work
            <Icon name="arrow" size={15} />
          </Link>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[15px] text-muted transition-colors hover:text-ink"
          >
            Curriculum vitae
            <Icon name="arrowUpRight" size={14} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 text-[15px] text-muted transition-colors hover:text-ink"
          >
            Email
            <Icon name="mail" size={14} />
          </a>
        </div>
      </div>
    </Container>
  </ShaderHero>
);

/**
 * Numbered project rows. On devices with a mouse, hovering a row shows that
 * project's figure floating beside the cursor.
 */
const WorkList = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const item = active !== null ? research[active] : null;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setActive(null)}
      className="relative"
    >
      <ul className="border-t border-rule-soft">
        {research.map((r, i) => (
          <Reveal as="li" key={r.slug} delay={i * 0.06}>
            <Link
              to={`/research#${r.slug}`}
              onMouseEnter={() => setActive(i)}
              className="work-row group grid gap-3 border-b border-rule-soft py-8 md:grid-cols-[64px_1fr_auto] md:items-baseline md:gap-8"
            >
              <span className="font-mono text-xs text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="transition-transform duration-500 ease-out group-hover:translate-x-3">
                <h3 className="text-2xl leading-tight transition-colors duration-300 group-hover:text-accent md:text-[34px]">
                  {r.title}
                </h3>
                <p className="mt-3 max-w-prose text-[15px] text-muted">
                  {r.summary}
                </p>
              </div>
              <span className="font-mono text-xs text-faint md:text-right">
                {r.period}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden [@media(pointer:fine)]:md:block"
        >
          <AnimatePresence>
            {item?.image && (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
                className={`absolute left-6 top-6 w-72 overflow-hidden rounded-lg border border-rule shadow-2xl shadow-black/60 ${
                  item.imageFit === "contain" ? "bg-white p-6" : "bg-raised"
                }`}
              >
                <img
                  src={item.image}
                  alt=""
                  className={`aspect-[4/3] w-full ${
                    item.imageFit === "contain" ? "object-contain" : "object-cover"
                  }`}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

const HomePage = () => (
  <>
    <Hero />

    <Container>
      <Section title="Selected work">
        <WorkList />
      </Section>

      <Section title="Currently">
        <div className="grid gap-5 md:grid-cols-2">
          {experience.slice(0, 2).map((e, i) => (
            <Reveal key={e.org} delay={i * 0.1}>
              <div className="glass-card h-full p-7">
                <div className="font-mono text-xs text-faint">{e.period}</div>
                <h3 className="mt-3 text-xl">{e.role}</h3>
                <div className="text-[15px] text-accent">
                  <OrgName org={e.org} orgUrl={e.orgUrl} orgs={e.orgs} />
                </div>
                <p className="mt-3 text-[15px] text-muted">{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </Container>
  </>
);

export default HomePage;
