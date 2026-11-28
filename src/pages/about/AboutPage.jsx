import { Container, Section } from "../../components/misc/Layout";
import PageHero from "../../components/fx/PageHero";
import Reveal from "../../components/fx/Reveal";
import {
  profile,
  experience,
  education,
  skills,
  beyond,
} from "../../content/site";
import OrgName from "../../components/misc/OrgName";

const Entry = ({ primary, secondary, secondaryUrl, orgs, period, detail }) => (
  <Reveal className="grid gap-1 border-b border-rule-soft py-6 md:grid-cols-[130px_1fr] md:gap-8">
    <div className="pt-1 font-mono text-xs text-faint">{period}</div>
    <div>
      <h3 className="text-lg">{primary}</h3>
      <div className="text-[15px] text-accent">
        <OrgName org={secondary} orgUrl={secondaryUrl} orgs={orgs} />
      </div>
      {detail && (
        <p className="mt-2 max-w-prose text-[15px] text-muted">{detail}</p>
      )}
    </div>
  </Reveal>
);

const AboutPage = () => (
  <>
    <PageHero
      eyebrow="About"
      title="Background"
      lead={profile.bio[0]}
      aside={
        <dl className="w-full border-t border-rule-soft md:w-[340px]">
          {[
            ["Now", `${experience[0].role}, ${experience[0].org}`],
            ["Based in", "Kochi, India"],
            [
              "Studied",
              `${education[0].degree.split(",")[0]}, ${education[0].org.split(",")[0]}`,
            ],
            ["Also", "Carnatic vocalist"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="grid grid-cols-[90px_1fr] gap-4 border-b border-rule-soft py-3 text-[15px]"
            >
              <dt className="font-mono text-xs leading-6 text-faint">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      }
    />
    <Container>
      <Section>
        <div className="max-w-prose space-y-6 text-[17px] text-muted">
          {profile.bio.slice(1).map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? "text-xl leading-relaxed text-ink" : ""}>
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Research interests">
        <ul className="grid gap-3 md:grid-cols-2">
          {profile.interests.map((i) => (
            <Reveal
              as="li"
              key={i}
              className="glass-card flex items-baseline gap-3 px-5 py-4 text-[15px] text-ink"
            >
              <span className="h-px w-4 shrink-0 translate-y-[-4px] bg-accent" />
              {i}
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section title="Experience">
        <div className="border-t border-rule-soft">
          {experience.map((e) => (
            <Entry
              key={`${e.org}-${e.role}`}
              primary={e.role}
              secondary={e.org}
              secondaryUrl={e.orgUrl}
              orgs={e.orgs}
              period={e.period}
              detail={e.detail}
            />
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="border-t border-rule-soft">
          {education.map((e) => (
            <Entry
              key={e.degree}
              primary={e.degree}
              secondary={e.org}
              period={e.period}
            />
          ))}
        </div>
      </Section>

      <Section title="Beyond research">
        <div className="space-y-14">
          {beyond.map((entry) => (
            <Reveal key={entry.title}>
              <h3 className="mb-6 text-4xl md:text-5xl">{entry.title}</h3>
              <div className="max-w-prose space-y-5 text-[17px] text-muted">
                {entry.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {entry.highlights.length > 0 && (
                <dl className="mt-8 border-t border-rule-soft">
                  {entry.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="grid gap-1 border-b border-rule-soft py-4 md:grid-cols-[260px_1fr] md:gap-8"
                    >
                      <dt className="text-[15px] text-ink">{h.label}</dt>
                      <dd className="text-[15px] text-muted">{h.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Technical">
        <div className="grid gap-5 md:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.08} className="glass-card p-6">
              <h3 className="mb-4 text-base">{s.group}</h3>
              <ul className="space-y-2 text-[15px] text-muted">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>
    </Container>
  </>
);

export default AboutPage;
