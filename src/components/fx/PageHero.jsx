import { Container } from "../misc/Layout";
import Reveal from "./Reveal";

/**
 * Header for inner pages. Deliberately plain: the light field and letter
 * reveal belong to the home page only. Each page puts its own content in the
 * header through `children` (an index, a statement, an address).
 */
const PageHero = ({ eyebrow, title, lead, children, aside = null }) => (
  <header className="border-b border-rule-soft">
    <Container className="grid gap-10 pb-14 pt-20 md:grid-cols-[1fr_auto] md:items-end md:pt-28">
      <div>
        {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
        <Reveal y={16}>
          <h1 className="page-title">{title}</h1>
        </Reveal>
        {lead && (
          <Reveal y={16} delay={0.08}>
            <p className="mt-7 max-w-[620px] text-lg leading-relaxed text-muted md:text-xl">
              {lead}
            </p>
          </Reveal>
        )}
        {children}
      </div>
      {aside && (
        <Reveal y={16} delay={0.15}>
          {aside}
        </Reveal>
      )}
    </Container>
  </header>
);

export default PageHero;
