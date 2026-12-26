export function DefinitionList({
  rows,
}: {
  rows: { term: string; value: string }[];
}) {
  return (
    <dl className="space-y-2.5 text-base">
      {rows.map(({ term, value }) => (
        <div key={term} className="gap-4 sm:grid sm:grid-cols-[9.5em_1fr]">
          <dt className="text-dim">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
