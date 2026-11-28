import Icon from "../misc/Icons";
import { FigurePlaceholder } from "../misc/Placeholder";
import Parallax from "../fx/Parallax";
import Reveal from "../fx/Reveal";

const ResearchEntry = ({ item, index = 0 }) => (
  <article
    id={item.slug}
    className="grid scroll-mt-24 gap-8 border-b border-rule-soft py-16 md:grid-cols-[340px_1fr] md:gap-14"
  >
    {/* self-start stops the frame stretching to the height of the text column,
        which would leave dead space under the image. */}
    <Reveal className="self-start md:sticky md:top-28">
      <div className="overflow-hidden rounded-xl border border-rule shadow-2xl shadow-black/40">
        <div
          className={`aspect-[4/3] overflow-hidden ${
            item.imageFit === "contain" ? "bg-white p-6" : ""
          }`}
        >
          <Parallax
            distance={item.imageFit === "contain" ? 0 : 50}
            className={`h-full w-full ${item.imageFit === "contain" ? "" : "scale-[1.18]"}`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.imageAlt ?? item.title}
                loading="lazy"
                className={`h-full w-full ${
                  item.imageFit === "contain"
                    ? "object-contain"
                    : "object-cover"
                }`}
              />
            ) : (
              <FigurePlaceholder kind={item.figure} />
            )}
          </Parallax>
        </div>
      </div>
    </Reveal>

    <Reveal delay={0.1}>
      <div className="mb-4 font-mono text-xs text-accent">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="eyebrow mb-3">
        {item.venue} · {item.period}
      </div>
      <h2 className="text-3xl leading-tight md:text-[38px]">{item.title}</h2>

      <div className="mt-5 space-y-4 max-w-prose text-muted">
        {item.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      {item.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-5">
          {item.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-accent transition-opacity hover:opacity-70"
            >
              {l.label}
              <Icon name="arrowUpRight" size={14} />
            </a>
          ))}
        </div>
      )}
    </Reveal>
  </article>
);

export default ResearchEntry;
