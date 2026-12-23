import { Fragment } from "react";

type Token = { word: string; em: boolean };

/** Splits text into words; segments wrapped in *asterisks* are flagged as emphasis. */
export function tokenize(text: string): Token[] {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part) => {
      const em = part.startsWith("*") && part.endsWith("*");
      const clean = em ? part.slice(1, -1) : part;
      return clean
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, em }));
    });
}

/**
 * Renders each word inside an overflow mask so it can slide up into view.
 * `wordClass` is applied to the moving inner span.
 */
export function SplitWords({
  text,
  wordClass = "",
  emClass = "italic text-accent",
}: {
  text: string;
  wordClass?: string;
  emClass?: string;
}) {
  const tokens = tokenize(text);
  return (
    <>
      {tokens.map((t, i) => (
        <Fragment key={i}>
          <span className="mask">
            <span className={`${wordClass} ${t.em ? emClass : ""}`}>{t.word}</span>
          </span>
          {i < tokens.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Plain rich text without masks: *emphasis* becomes an italic span. */
export function Rich({ text, emClass = "italic text-accent" }: { text: string; emClass?: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).filter(Boolean).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={`font-serif not-italic ${emClass}`}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
