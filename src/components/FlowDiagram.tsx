/**
 * One diagram component, reused by every case study with different labels.
 * Built from real elements rather than an image so it stays sharp, respects the
 * colour tokens, reflows from a row to a column on narrow screens, and reads as
 * an ordered list to a screen reader.
 */
export function FlowDiagram({
  nodes,
  caption,
}: {
  nodes: { label: string; sub: string }[];
  caption: string;
}) {
  return (
    <figure className="my-8">
      <ol className="flex flex-col sm:flex-row sm:items-stretch">
        {nodes.map((node, i) => (
          <li
            key={node.label}
            className="flex flex-col items-stretch sm:flex-1 sm:flex-row sm:items-stretch"
          >
            <div className="flex-1 rounded-md border border-rule bg-surface px-3 py-3">
              <p className="mono font-medium text-ink">{node.label}</p>
              <p className="mono mt-0.5 text-[0.6875rem] leading-snug text-ink-3">
                {node.sub}
              </p>
            </div>
            {i < nodes.length - 1 && (
              <span
                aria-hidden="true"
                /* One glyph for both axes: rotated a quarter turn when the
                   diagram stacks vertically. */
                className="flex shrink-0 rotate-90 items-center justify-center py-1.5 text-ink-3 sm:rotate-0 sm:px-2 sm:py-0"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-ink-3">{caption}</figcaption>
    </figure>
  );
}
