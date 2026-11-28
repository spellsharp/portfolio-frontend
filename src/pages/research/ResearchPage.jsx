import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Container } from "../../components/misc/Layout";
import PageHero from "../../components/fx/PageHero";
import ResearchEntry from "../../components/research/ResearchEntry";
import Publications from "../../components/research/Publications";
import { research } from "../../content/site";

const ResearchPage = () => {
  const { hash } = useLocation();

  // Deep links from the home page land on a specific entry.
  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Research"
        title="Selected work"
        lead="Machine learning applied to clinical imaging, and the scientific ML infrastructure that supports it."
      />
      <Container>
        {research.map((item, i) => (
          <ResearchEntry key={item.slug} item={item} index={i} />
        ))}
        <Publications />
      </Container>
    </>
  );
};

export default ResearchPage;
