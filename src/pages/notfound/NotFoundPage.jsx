import { Link } from "react-router-dom";
import { Container } from "../../components/misc/Layout";
import Icon from "../../components/misc/Icons";

const NotFoundPage = () => (
  <Container className="flex min-h-[70vh] flex-col justify-center">
    <div className="eyebrow mb-5">Error 404</div>
    <h1 className="page-title">This page doesn't exist</h1>
    <p className="mt-6 max-w-prose text-lg text-muted">
      The link may be out of date, or the page has moved.
    </p>
    <Link
      to="/"
      className="mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-accent px-5 py-2 text-[15px] text-accent transition-colors hover:bg-accent hover:text-bg"
    >
      Back home
      <Icon name="arrow" size={15} />
    </Link>
  </Container>
);

export default NotFoundPage;
