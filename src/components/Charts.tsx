import { useRouter } from 'next/router';

export type Series = 'blood' | 'rn' | 'rnjs';

const fill: Record<Series, string> = { blood: 'bg-[#d8432b]', rn: 'bg-[#2f6fd6]', rnjs: 'bg-[#2f6fd6]' };

const useFormat = () => {
  const { locale } = useRouter();
  return (value: number) => value.toLocaleString(locale, { maximumFractionDigits: 1 });
};

const Swatch = ({ className }: { className: string }) => <span aria-hidden className={`inline-block h-3 w-3 shrink-0 rounded-sm ${className}`} />;

const Frame = ({ title, note, legend, children }: { title: string; note: string; legend: [string, string][]; children: React.ReactNode }) => (
  <figure className="my-10 rounded-2xl bg-[#f3f5f8] p-5 dark:bg-white/[.07] sm:p-7">
    <figcaption>
      <p className="text-xl font-extrabold leading-tight tracking-tight">{title}</p>
      <p className="mt-1 text-base opacity-80">{note}</p>
    </figcaption>
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-base">
      {legend.map(([label, color]) => <li key={label} className="flex items-center gap-2"><Swatch className={color} />{label}</li>)}
    </ul>
    <div className="mt-5">{children}</div>
  </figure>
);

// O valor da dica também está na tabela, então nada depende do mouse.
const Tip = ({ children }: { children: React.ReactNode }) => (
  <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 z-10 mb-1 hidden w-max max-w-[16rem] rounded-lg bg-coal px-3 py-1.5 text-sm font-medium text-paper group-hover:block group-focus-visible:block">{children}</span>
);

const Table = ({ label, head, rows }: { label: string; head: string[]; rows: (string | number)[][] }) => {
  const format = useFormat();
  return (
    <details className="mt-5 text-base">
      <summary className="cursor-pointer font-semibold">{label}</summary>
      <DataTable head={head} rows={rows.map((row) => row.map((cell) => (typeof cell === 'number' ? format(cell) : cell)))} />
    </details>
  );
};

export const DataTable = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label={head.join(', ')}>
    <table className={`w-full ${head.length > 3 ? 'min-w-[36rem]' : ''} border-collapse text-left text-base`}>
      <thead><tr>{head.map((cell, i) => <th key={i} scope="col" className={`border-b-2 border-current/30 py-2 pr-4 font-bold ${i ? 'text-right' : ''}`}>{cell}</th>)}</tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-black/10 dark:border-white/15">
            {row.map((cell, i) => i ? <td key={i} className="py-2 pr-4 text-right tabular-nums">{cell}</td> : <th key={i} scope="row" className="py-2 pr-4 font-medium">{cell}</th>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export interface BarGroup { label: string; bars: { series: Series; value: number; min: number; max: number }[] }

export const BarChart = ({ title, note, unit, names, groups, texts }: { title: string; note: string; unit: string; names: Record<Series, string>; groups: BarGroup[]; texts: { table: string; range: string; group: string } }) => {
  const format = useFormat();
  const max = Math.max(...groups.flatMap((group) => group.bars.map((bar) => bar.value)));
  const series = groups[0].bars.map((bar) => bar.series);
  return (
    <Frame title={title} note={note} legend={series.map((id) => [names[id], fill[id]])}>
      <div className="grid gap-5">
        {groups.map(({ label, bars }) => (
          <div key={label}>
            <p className="mb-1.5 text-base font-semibold">{label}</p>
            <div className="grid gap-0.5">
              {bars.map((bar) => (
                <div key={bar.series} tabIndex={0} aria-label={`${label}, ${names[bar.series]}: ${format(bar.value)} ${unit}`} className="group relative flex items-center gap-2 pr-20">
                  <Tip>{names[bar.series]}: {texts.range} {format(bar.min)} - {format(bar.max)} {unit}</Tip>
                  <div className={`h-6 shrink-0 rounded-r ${fill[bar.series]} group-hover:brightness-110`} style={{ width: `${bar.value / max * 100}%` }} />
                  <span className="whitespace-nowrap text-base font-bold tabular-nums">{format(bar.value)} {unit}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Table label={texts.table} head={[texts.group, ...series.map((id) => `${names[id]} (${unit})`)]} rows={groups.map(({ label, bars }) => [label, ...bars.map((bar) => bar.value)])} />
    </Frame>
  );
};

export interface ThreadRow { series: Series; code: number; ui: number; render: number; total: number }

export const ThreadChart = ({ title, note, names, threads, rows, texts }: { title: string; note: string; names: Record<Series, string>; threads: [string, string, string, string]; rows: ThreadRow[]; texts: { table: string; total: string; group: string } }) => {
  const format = useFormat();
  const max = Math.max(...rows.map((row) => row.total));
  const greys = ['bg-[#6b7280]', 'bg-[#9aa1ad]', 'bg-[#c6cad2]'];
  const parts = (row: ThreadRow) => [row.code, row.ui, row.render, row.total - row.code - row.ui - row.render];
  return (
    <Frame title={title} note={note} legend={[[`${threads[0]} (Blood)`, fill.blood], [`${threads[0]} (React Native)`, fill.rn], ...threads.slice(1).map((label, i) => [label, greys[i]] as [string, string])]}>
      <div className="grid gap-4">
        {rows.map((row) => (
          <div key={row.series}>
            <p className="mb-1.5 text-base font-semibold">{names[row.series]}</p>
            <div className="flex items-center gap-2 pr-16">
              <div className="flex h-6 shrink-0 gap-0.5" style={{ width: `${row.total / max * 100}%` }}>
                {parts(row).map((value, i) => (
                  <div key={i} tabIndex={0} aria-label={`${threads[i]}: ${format(value)}%`} style={{ flexGrow: value, flexBasis: 0 }} className={`group relative last:rounded-r ${i ? greys[i - 1] : fill[row.series]}`}>
                    <Tip>{threads[i]}: {format(value)}%</Tip>
                  </div>
                ))}
              </div>
              <span className="text-base font-bold tabular-nums">{format(row.total)}%</span>
            </div>
          </div>
        ))}
      </div>
      <Table label={texts.table} head={[texts.group, ...threads.map((label) => `${label} (%)`), `${texts.total} (%)`]} rows={rows.map((row) => [names[row.series], ...parts(row), row.total])} />
    </Frame>
  );
};
