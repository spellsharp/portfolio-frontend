import { Link } from "react-router-dom";
import { Container } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";
import ShaderHero from "../../components/fx/ShaderHero";
import RevealText from "../../components/fx/RevealText";

const NotFoundPage = () => (
  <ShaderHero className="min-h-[calc(100svh-72px)]">
    <Container className="flex w-full flex-1 flex-col justify-center py-20">
      <div className="eyebrow mb-5">Error 404</div>
      <h1 className="hero-name" aria-label="Page not found">
        <RevealText text="Lost?" />
      </h1>
      <p className="hero-fade-in mt-8 max-w-prose text-lg text-muted">
        This page doesn't exist. The link may be out of date, or the page has
        moved.
      </p>
      <Link
        to="/"
        className="hero-fade-in mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-accent px-5 py-2 text-[15px] text-accent transition-colors hover:bg-accent hover:text-bg"
      >
        Back home
        <Icon name="arrow" size={15} />
      </Link>
    </Container>
  </ShaderHero>
);

export default NotFoundPage;
