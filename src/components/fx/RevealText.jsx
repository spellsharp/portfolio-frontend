/**
 * Text whose characters rise in one after another on load. Words stay whole
 * so long titles still wrap at spaces. The parent should carry the accessible
 * label; the characters are hidden from screen readers.
 */
const RevealText = ({ text, delay = 0, step = 0.035, className = "" }) => {
  let n = 0;
  return (
    <span className={`reveal-line ${className}`} aria-hidden="true">
      {text.split(" ").map((word, w, words) => (
        <span key={w}>
          <span className="reveal-word">
            {[...word].map((ch) => (
              <span
                key={n}
                className="reveal-char"
                style={{ animationDelay: `${delay + n++ * step}s` }}
              >
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
};

export default RevealText;
