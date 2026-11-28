import { Link } from "react-router-dom";
import { Container, Section } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";
import HeroShader from "../../components/home/HeroShader";
import OrgName from "../../components/misc/OrgName";
import { profile, research, experience } from "../../content/site";

const heroFacts = [
  "Maitri-Labs, Kochi",
  "2 papers at MICCAI 2026 workshops",
  "Google Summer of Code 2025, DeepChem",
  "Young Indian Cultural Ambassador 2026",
];

// Name split into characters that rise in one after another on load.
const RevealLine = ({ text, delay = 0, className = "" }) => (
  <span className={`reveal-line ${className}`} aria-hidden="true">
    {[...text].map((ch, i) => (
      <span
        key={i}
        className="reveal-char"
        style={{ animationDelay: `${delay + i * 0.035}s` }}
      >
        {ch === " " ? "\u00a0" : ch}
      </span>
    ))}
  </span>
);

// Hero: very large type over a slow WebGL light field and film grain.
const Hero = () => {
  return (
    <section className="hero relative isolate flex min-h-[calc(100svh-72px)] flex-col overflow-hidden">
      <HeroShader className="-z-20" />
      <div aria-hidden="true" className="hero-grain" />

      <Container className="flex flex-1 flex-col justify-center py-20">
        <div className="eyebrow mb-6">
          {profile.role} · <OrgName org={profile.org} orgUrl={profile.orgUrl} />
        </div>
        <h1 className="hero-name" aria-label={profile.name}>
          <RevealLine text="Shrisharanyan" />
          <RevealLine text="Vasu" delay={0.35} className="italic" />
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

      <Container className="hero-fade-in w-full pb-8">
        <ul className="grid gap-3 border-t border-rule-soft pt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-faint sm:grid-cols-2 lg:grid-cols-4">
          {heroFacts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

const HomePage = () => (
  <>
    <Hero />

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
