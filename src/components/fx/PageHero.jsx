import { Container } from "../misc/Layout";
import ShaderHero from "./ShaderHero";
import RevealText from "./RevealText";

/** Header for inner pages: eyebrow, large rising title, lead. */
const PageHero = ({ eyebrow, title, lead, children }) => (
  <ShaderHero className="min-h-[58vh]">
    <Container className="flex w-full flex-1 flex-col justify-end pb-16 pt-28">
      {eyebrow && <div className="eyebrow mb-5">{eyebrow}</div>}
      <h1 className="page-title" aria-label={title}>
        <RevealText text={title} step={0.03} />
      </h1>
      {lead && (
        <p className="hero-fade-in mt-7 max-w-[600px] text-lg leading-relaxed text-muted md:text-xl">
          {lead}
        </p>
      )}
      {children}
    </Container>
  </ShaderHero>
);

export default PageHero;
