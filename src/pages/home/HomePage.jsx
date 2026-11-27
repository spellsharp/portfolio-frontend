import { Link } from "react-router-dom";
import { Container, Section } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";
import OrgName from "../../components/misc/OrgName";
import { profile, research, experience } from "../../content/site";

const HomePage = () => (
  <>
    {/* Hero: the portrait fills the band as a dark, muted background.
        data-theme="dark" scopes the dark tokens to this band, so the text is
        light on the photo in both site themes. */}
    <section
      data-theme="dark"
      className="relative overflow-hidden bg-bg text-ink"
    >
      {profile.portrait && (
        // On desktop the photo covers the right part of the band only, so the
        // face sits beside the text, not behind it.
        <div className="absolute inset-y-0 right-0 w-full md:w-[65%] md:max-w-[900px]">
          <img
            src={profile.portrait}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-[center_30%] grayscale-[40%]"
          />
          <div aria-hidden="true" className="hero-shade absolute -inset-1" />
        </div>
      )}

      <Container className="relative">
        <div className="max-w-[560px] py-28 md:flex md:min-h-[620px] md:flex-col md:justify-center md:py-24">
          <div className="eyebrow mb-5">
            {profile.role} ·{" "}
            <OrgName org={profile.org} orgUrl={profile.orgUrl} />
          </div>
          <h1 className="text-4xl leading-[1.1] md:text-6xl">{profile.name}</h1>
          <p className="mt-6 max-w-prose text-lg text-muted">
            {profile.tagline}
          </p>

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
