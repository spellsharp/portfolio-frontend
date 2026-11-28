import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Container } from "../../components/misc/Layout";
import PageHero from "../../components/fx/PageHero";
import ResearchEntry from "../../components/research/ResearchEntry";
import Publications from "../../components/research/Publications";
import { research, publications } from "../../content/site";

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
        aside={
          <div className="w-full md:w-[340px]">
            <div className="mb-3 flex gap-6 font-mono text-xs text-faint">
              <span>{research.length} projects</span>
              <span>
                {publications.filter((p) => p.title).length} publications
              </span>
            </div>
            <ol className="border-t border-rule-soft">
              {research.map((r, i) => (
                <li key={r.slug}>
                  <a
                    href={`#${r.slug}`}
                    className="group flex items-baseline gap-4 border-b border-rule-soft py-3 text-[15px] text-muted transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="line-clamp-1">
                      {r.title.split(":")[0]}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        }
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
