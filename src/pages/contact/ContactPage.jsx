import { Container, Section } from "../../components/misc/Layout";
import PageHero from "../../components/fx/PageHero";
import Reveal from "../../components/fx/Reveal";
import Icon from "../../components/misc/Icons";
import { profile, socials } from "../../content/site";

const ContactPage = () => (
  <>
    <PageHero
      eyebrow="Contact"
      title="Get in touch"
      lead="Open to conversations about clinical machine learning, medical imaging, and open-source scientific tooling."
    >
      <a
        href={`mailto:${profile.email}`}
        className="hero-fade-in group mt-10 inline-flex w-fit items-center gap-3 font-serif text-2xl text-ink md:text-[44px]"
      >
        <span className="underline-grow">{profile.email}</span>
        <Icon
          name="arrowUpRight"
          size={26}
          className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </a>
    </PageHero>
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
