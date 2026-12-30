import Card from "@components/cards/Card";
import { useEffect, useState } from "react";
import type { ProjectHistory } from "../../data/history/types";
import ActivityChart from "./ActivityChart";
import CommitTimeline from "./CommitTimeline";
import { loadProjectHistory } from "./historyData";
import {
  buildActivity,
  formatCommits,
  formatIsoDate,
} from "./historyBuckets";
import TypeBreakdown from "./TypeBreakdown";

// Renders nothing when the project has no history file (or it is empty).
// The parent passes key={slug}, so loaded state and chart state reset per project.
export default function CommitHistory({ slug }: { slug: string }) {
  const [loaded, setLoaded] = useState<{ slug: string; history: ProjectHistory | null } | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    loadProjectHistory(slug).then((history) => {
      if (!cancelled) setLoaded({ slug, history });
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const history = loaded?.slug === slug ? loaded.history : null;
  if (!history || history.total === 0) return null;

  return <HistoryContent history={history} />;
}

function HistoryContent({ history }: { history: ProjectHistory }) {
  const activity = buildActivity(history.byDay, history.first, history.last);
  const isPublic = history.visibility === "public";

  return (
    <section aria-labelledby="historial-title" className="flex flex-col gap-6">
      <h2 id="historial-title" className="text-headline-md text-on-surface">
        Historial de commits
      </h2>
      {!isPublic && (
        <p className="text-body-md text-on-surface-variant">
          Proyecto privado: solo se muestran datos agregados.
        </p>
      )}

      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card className="flex flex-col gap-1">
          <dt className="font-mono text-label-md uppercase text-on-surface-variant">
            Total de commits
          </dt>
          <dd className="text-headline-md tabular-nums text-on-surface">
            {history.total}
          </dd>
        </Card>
        <Card className="flex flex-col gap-1">
          <dt className="font-mono text-label-md uppercase text-on-surface-variant">
            Primer commit
          </dt>
          <dd className="text-headline-md tabular-nums text-on-surface">
            {formatIsoDate(history.first)}
          </dd>
        </Card>
        <Card className="flex flex-col gap-1">
          <dt className="font-mono text-label-md uppercase text-on-surface-variant">
            Último commit
          </dt>
          <dd className="text-headline-md tabular-nums text-on-surface">
            {formatIsoDate(history.last)}
          </dd>
        </Card>
      </dl>

      <Card className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-headline-sm text-on-surface">Actividad</h3>
          <p className="font-mono text-code-sm text-on-surface-variant">
            {formatCommits(history.total)} por {activity.granularityNoun}
          </p>
        </div>
        <ActivityChart series={activity} />
      </Card>

      <Card className="flex flex-col gap-6">
        <h3 className="text-headline-sm text-on-surface">Distribución por tipo</h3>
        <TypeBreakdown byType={history.byType} />
      </Card>

      {history.visibility === "public" && history.commits.length > 0 && (
        <Card className="flex flex-col gap-6">
          <h3 className="text-headline-sm text-on-surface">Línea de tiempo</h3>
          <CommitTimeline commits={history.commits} />
        </Card>
      )}
    </section>
  );
}
