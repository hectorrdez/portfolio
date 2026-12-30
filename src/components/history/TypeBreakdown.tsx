const TYPE_LABELS: Record<string, string> = {
  feat: "Funcionalidades",
  fix: "Correcciones",
  docs: "Documentación",
  test: "Pruebas",
  chore: "Mantenimiento",
  refactor: "Refactorización",
  style: "Estilo",
  ci: "Integración continua",
  build: "Build",
  perf: "Rendimiento",
  other: "Otros",
};

interface TypeRow {
  type: string;
  count: number;
  /** Exact share, 0-100, used for the bar width. */
  share: number;
}

function sortedRows(byType: Record<string, number>): TypeRow[] {
  const entries = Object.entries(byType).filter(([, count]) => count > 0);
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  return entries
    .map(([type, count]) => ({ type, count, share: (count / total) * 100 }))
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
}

export default function TypeBreakdown({ byType }: { byType: Record<string, number> }) {
  const rows = sortedRows(byType);

  return (
    <ul className="flex flex-col gap-4">
      {rows.map((row) => (
        <li key={row.type} className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="min-w-0 break-words text-body-sm text-on-surface">
              {TYPE_LABELS[row.type] ?? row.type}{" "}
              <span className="font-mono text-code-sm text-on-surface-variant">({row.type})</span>
            </span>
            <span className="font-mono text-code-md tabular-nums text-on-surface">
              {row.count} · {Math.round(row.share)} %
            </span>
          </div>
          <div aria-hidden className="relative h-2 rounded bg-surface-container-high">
            <div
              className="absolute inset-y-0 left-0 rounded bg-primary"
              style={{ width: `${row.share}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
