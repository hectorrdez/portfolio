import { useRef, useState, type KeyboardEvent } from "react";
import { formatCommits, type ActivitySeries } from "./historyBuckets";

// Roving tabindex: the chart is one tab stop. Arrows / Home / End move between
// bars. Hover and focus both fill the readout above the chart.
export default function ActivityChart({ series }: { series: ActivitySeries }) {
  const { buckets, max } = series;
  const lastIndex = buckets.length - 1;
  const [tabStop, setTabStop] = useState(lastIndex);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const active = hovered ?? focused;
  const readout =
    active === null
      ? "Pasa el cursor o usa las flechas sobre una barra."
      : `${buckets[active].label}: ${formatCommits(buckets[active].count)}`;

  function moveTo(index: number) {
    const next = Math.min(Math.max(index, 0), lastIndex);
    setTabStop(next);
    buttons.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
        moveTo(index + 1);
        break;
      case "ArrowLeft":
        moveTo(index - 1);
        break;
      case "Home":
        moveTo(0);
        break;
      case "End":
        moveTo(lastIndex);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p aria-hidden className="font-mono text-code-md text-on-surface min-h-5">
          {readout}
        </p>
        <p className="font-mono text-label-md text-on-surface-variant">
          Máximo: {max}
        </p>
      </div>
      <div
        role="group"
        aria-label={`Commits por ${series.granularityNoun}`}
        className="flex h-40 items-stretch gap-0.5 border-b border-outline-variant"
      >
        {buckets.map((bucket, index) => (
          <button
            key={bucket.start}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            tabIndex={index === tabStop ? 0 : -1}
            aria-label={`${bucket.label}: ${formatCommits(bucket.count)}`}
            onFocus={() => {
              setFocused(index);
              setTabStop(index);
            }}
            onBlur={() => setFocused(null)}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() => setHovered(null)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`relative flex-1 min-w-0 rounded transition-colors duration-200 ${
              active === index ? "bg-surface-container-high" : ""
            }`}
          >
            {bucket.count > 0 && (
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 rounded-t bg-primary"
                style={{ height: `${(bucket.count / max) * 100}%` }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="flex justify-between gap-3 font-mono text-label-md text-on-surface-variant">
        <span>{buckets[0]?.shortLabel}</span>
        <span>{buckets[lastIndex]?.shortLabel}</span>
      </div>
      <details className="group">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-mono text-code-md text-primary hover:underline">
          Ver datos en tabla
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <caption className="sr-only">Commits por {series.granularityNoun}</caption>
            <thead>
              <tr className="border-b border-outline-variant">
                <th scope="col" className="py-2 pr-4 font-mono text-label-md text-on-surface-variant">
                  Periodo
                </th>
                <th scope="col" className="py-2 text-right font-mono text-label-md text-on-surface-variant">
                  Commits
                </th>
              </tr>
            </thead>
            <tbody>
              {buckets.map((bucket) => (
                <tr key={bucket.start} className="border-b border-outline-variant last:border-b-0">
                  <td className="py-2 pr-4 text-on-surface">{bucket.label}</td>
                  <td className="py-2 text-right font-mono tabular-nums text-on-surface">
                    {bucket.count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
