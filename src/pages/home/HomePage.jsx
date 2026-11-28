import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Section } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";
import OrgName from "../../components/misc/OrgName";
import { profile, research, experience } from "../../content/site";

const facets = [
  "build deep learning models for medical imaging.",
  "contribute to MONAI and DeepChem.",
  "perform Carnatic music on stage.",
  "teach AI agents to read 3D hearts.",
];

const heroFacts = [
  "Deep learning researcher, Maitri-Labs, Kochi",
  "2 papers at MICCAI 2026 workshops",
  "Google Summer of Code 2025, DeepChem",
  "Young Indian Cultural Ambassador 2026",
];

// "I ___." with the blank cycling through facets. Screen readers get one
// static sentence; reduced-motion users see the first facet only.
const RotatingLine = () => {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let swap;
    const id = setInterval(() => {
      setShown(false);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % facets.length);
        setShown(true);
      }, 350);
    }, 3200);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  return (
    <p className="min-h-[3.6em] text-xl leading-snug text-muted md:text-[22px]">
      <span className="sr-only">{profile.tagline}</span>
      <span aria-hidden="true">
        I{" "}
        <span
          className={`text-ink transition-opacity duration-300 ${
            shown ? "opacity-100" : "opacity-0"
          }`}
        >
          {facets[i]}
        </span>
      </span>
    </p>
  );
};

const HomePage = () => (
  <>
    {/* Hero: the name runs large across the top and crosses the corner of a
        full-colour portrait. A rotating line says who Sharan is beyond one job. */}
    <section className="relative overflow-hidden">
      <Container className="relative">
        {profile.portrait && (
          <div className="relative -mx-6 mb-[-4.5rem] md:absolute md:right-10 md:top-28 md:mx-0 md:mb-0 md:w-[44%]">
            <img
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] max-h-[62vh] w-full object-cover object-[0%_30%] md:max-h-none md:rounded-[4px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent md:hidden"
            />
          </div>
        )}

        <div className="relative z-10 pb-20 md:min-h-[760px] md:pb-24 md:pt-20">
          <div className="eyebrow mb-4">Hi, I'm {profile.short}</div>
          <h1 className="hero-name">
            Shrisharanyan
            <br />
            Vasu
          </h1>

          <div className="mt-8 max-w-[470px]">
            <RotatingLine />

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 border-b border-accent pb-0.5 text-[15px] text-accent transition-opacity hover:opacity-70"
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

            <ul className="mt-12 grid gap-2 font-mono text-[12px] text-faint">
              {heroFacts.map((f) => (
                <li key={f} className="flex items-baseline gap-3">
                  <span className="text-accent">—</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>

    <Container>
      {/* Selected work */}
      <Section title="Selected work">
        <ul className="divide-y divide-rule-soft border-y border-rule-soft">
          {research.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/research#${item.slug}`}
                className="group grid gap-2 py-6 md:grid-cols-[1fr_auto] md:items-baseline md:gap-8"
              >
                <div>
                  <h3 className="text-xl transition-colors group-hover:text-accent md:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-prose text-[15px] text-muted">
                    {item.summary}
                  </p>
                </div>
                <div className="font-mono text-xs text-faint md:text-right">
                  {item.period}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Now */}
      <Section title="Currently">
        <div className="grid gap-8 md:grid-cols-2">
          {experience.slice(0, 2).map((e) => (
            <div key={e.org}>
              <div className="font-mono text-xs text-faint">{e.period}</div>
              <h3 className="mt-2 text-lg">{e.role}</h3>
              <div className="text-[15px] text-accent">
                <OrgName org={e.org} orgUrl={e.orgUrl} orgs={e.orgs} />
              </div>
              <p className="mt-2 text-[15px] text-muted">{e.detail}</p>
            </div>
          ))}
        </div>
      </Section>
    </Container>
  </>
);

export default HomePage;
