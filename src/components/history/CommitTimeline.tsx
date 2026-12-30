import type { PublicCommit } from "../../data/history/types";
import { ExternalLink } from "lucide-react";
import { useRef, useState } from "react";
import Button from "@components/controls/Button";
import { formatIsoDate } from "./historyBuckets";

const PAGE_SIZE = 20;

export default function CommitTimeline({ commits }: { commits: PublicCommit[] }) {
  const [shown, setShown] = useState(Math.min(PAGE_SIZE, commits.length));
  const countRef = useRef<HTMLParagraphElement>(null);
  const remaining = commits.length - shown;

  function showMore() {
    const next = Math.min(shown + PAGE_SIZE, commits.length);
    setShown(next);
    // The button disappears once everything is shown: move focus to the counter
    // so keyboard users are not dropped at the top of the page.
    if (next === commits.length) countRef.current?.focus();
  }

  return (
    <div className="flex flex-col gap-6">
      <ol className="flex flex-col">
        {commits.slice(0, shown).map((commit, index) => (
          <li
            key={`${commit.hash}-${index}`}
            className="flex min-w-0 flex-col gap-1 border-b border-outline-variant py-4 first:pt-0 last:border-b-0 last:pb-0"
          >
            <div className="flex flex-wrap items-center gap-x-4">
              <time
                dateTime={commit.date}
                className="font-mono text-code-sm text-on-surface-variant"
              >
                {formatIsoDate(commit.date)}
              </time>
              <a
                href={commit.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver commit ${commit.hash} (se abre en una pestaña nueva)`}
                className="inline-flex min-h-11 items-center gap-1.5 font-mono text-code-md text-primary hover:underline"
              >
                {commit.hash}
                <ExternalLink size={14} aria-hidden />
              </a>
            </div>
            <p className="break-words text-body-md text-on-surface">{commit.message}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          ref={countRef}
          tabIndex={-1}
          className="font-mono text-code-sm text-on-surface-variant"
        >
          Mostrando {shown} de {commits.length}
        </p>
        {remaining > 0 && (
          <Button variant="secondary" onClick={showMore} className="self-start sm:self-auto">
            Mostrar más
          </Button>
        )}
      </div>
    </div>
  );
}
