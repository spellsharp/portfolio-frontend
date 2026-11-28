import { Container, Section } from "../../components/misc/Layout";
import PageHero from "../../components/fx/PageHero";
import Reveal from "../../components/fx/Reveal";
import Icon from "../../components/misc/Icons";
import { profile, socials } from "../../content/site";

const ContactPage = () => (
  <>
    <PageHero
      eyebrow="Contact"
      title={
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex flex-wrap items-baseline gap-x-4"
        >
          <span className="underline-grow contact-email">
            {profile.email.split("@")[0]}@<wbr />
            {profile.email.split("@")[1]}
          </span>
          <Icon
            name="arrowUpRight"
            size={30}
            className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      }
      lead="Open to conversations about clinical machine learning, medical imaging, and open-source scientific tooling."
    />
    <Container>
      <Section title="Elsewhere">
        <ul className="border-t border-rule-soft">
          {socials
            .filter((s) => !s.href.startsWith("mailto:"))
            .map((s) => (
              <Reveal
                as="li"
                key={s.label}
                className="border-b border-rule-soft"
              >
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-6 text-xl text-muted transition-all duration-300 hover:pl-3 hover:text-ink md:text-2xl"
                >
                  <span className="flex items-center gap-3">
                    <Icon name={s.icon} size={16} />
                    {s.label}
                  </span>
                  <Icon
                    name="arrowUpRight"
                    size={15}
                    className="text-faint transition-colors group-hover:text-accent"
                  />
                </a>
              </Reveal>
            ))}
        </ul>
      </Section>
    </Container>
  </>
);

export default ContactPage;
