// Illustrative stand-ins used until real screenshots are added.
// Every mock carries a "dummy data" label so nothing reads as a real company figure.
import type { Visual } from '@/lib/types';

const branchRows = [
  { b: 'Branch A', w: ['412', '398', '431'], s: 'Submitted' },
  { b: 'Branch B', w: ['287', '301', '296'], s: 'Submitted' },
  { b: 'Branch C', w: ['156', '149', '171'], s: 'Revised' },
  { b: 'Branch D', w: ['520', '544', '—'], s: 'Draft' },
  { b: 'Branch E', w: ['198', '205', '212'], s: 'Submitted' },
];
const changeLog = [
  { a: 'Branch C · W2 · 141 → 149', r: 'Late PO from customer, confirmed by sales head' },
  { a: 'Branch A · Plan · 1,600 → 1,650', r: 'Target revised after monthly review' },
];

export function BranchSummaryMock({ withLog = true }: { withLog?: boolean }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white text-ink shadow-[0_20px_40px_rgba(20,40,75,.18)]">
      <div className="flex justify-between gap-3 bg-navy px-4 py-3 text-[13px] font-bold text-white">
        <span>Sales Report · Summary</span>
        <span className="font-medium opacity-75">dummy data</span>
      </div>
      <div className="flex flex-wrap">
        <div className="min-w-0 flex-[1.5_1_320px] overflow-x-auto p-4">
          <div className="min-w-[300px]">
            <div className="grid grid-cols-[1.3fr_repeat(3,1fr)_1.2fr] border-b border-line pb-2 text-xs text-muted">
              <span>Branch</span><span>W1</span><span>W2</span><span>W3</span><span>Status</span>
            </div>
            {branchRows.map((r) => (
              <div key={r.b} className="grid grid-cols-[1.3fr_repeat(3,1fr)_1.2fr] items-center border-b border-surface py-2 text-[13px] tabular-nums">
                <span className="font-bold">{r.b}</span>
                {r.w.map((v, i) => <span key={i}>{v}</span>)}
                <span className={r.s === 'Draft' ? 'text-muted' : r.s === 'Revised' ? 'font-bold text-blue' : 'font-bold text-navy'}>{r.s}</span>
              </div>
            ))}
          </div>
        </div>
        {withLog && (
          <div className="min-w-0 flex-[1_1_240px] bg-surface p-4">
            <div className="mb-1 text-sm font-extrabold text-navy">Change log · needs review</div>
            {changeLog.map((l) => (
              <div key={l.a} className="border-b border-line py-2.5">
                <div className="text-xs font-bold text-blue">{l.a}</div>
                <div className="mt-0.5 text-[13px]">“{l.r}”</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const marketBars = [[80, 52], [64, 40], [92, 71], [55, 38], [74, 60], [46, 22]];

export function MarketBarsMock() {
  return (
    <div className="rounded-2xl bg-white p-4 text-ink">
      <div className="flex justify-between text-[12.5px] font-bold">
        <span>Market size vs actual</span>
        <span className="text-muted">dummy data</span>
      </div>
      <div className="mt-3 flex h-24 items-end gap-3" role="img" aria-label="Illustrative bar chart with dummy values">
        {marketBars.map(([m, a], i) => (
          <span key={i} className="flex h-full flex-1 items-end gap-[3px]">
            <span className="block flex-1 rounded-t bg-navy" style={{ height: `${m}%` }} />
            <span className="block flex-1 rounded-t bg-accent" style={{ height: `${a}%` }} />
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-4 text-[11px] font-semibold text-muted">
        <span className="flex items-center gap-1.5"><i className="block h-2.5 w-2.5 rounded-sm bg-navy" />Market size</span>
        <span className="flex items-center gap-1.5"><i className="block h-2.5 w-2.5 rounded-sm bg-accent" />Actual sales</span>
      </div>
    </div>
  );
}

export function OnTimeMock() {
  return (
    <div className="rounded-2xl bg-white p-4 text-ink">
      <div className="flex justify-between gap-3 text-[12.5px] font-bold">
        <span>On-time delivery · 1,000 POs</span>
        <span className="text-muted">simulated data</span>
      </div>
      <div className="mt-3 flex h-10 overflow-hidden rounded-xl text-[13px] font-extrabold" role="img" aria-label="On time 50.7 percent, late 49.3 percent">
        <div className="flex items-center whitespace-nowrap bg-navy pl-3 text-white" style={{ width: '50.7%' }}>On time 50.7%</div>
        <div className="flex items-center justify-end whitespace-nowrap bg-accent pr-3 text-navy" style={{ width: '49.3%' }}>Late 49.3%</div>
      </div>
    </div>
  );
}

const aircraft = [
  ['Boeing 747-400', 4.7], ['Boeing 747', 4.4], ['Boeing 787', 4.4], ['Boeing 777', 4.4], ['A320', 4.3],
] as const;

export function AircraftMock() {
  return (
    <div className="rounded-2xl bg-white p-4 text-ink">
      <div className="flex justify-between gap-3 text-[12.5px] font-bold">
        <span>Average overall rating by aircraft</span>
        <span className="text-muted">top 5</span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        {aircraft.map(([name, v]) => (
          <div key={name} className="grid grid-cols-[110px_1fr_32px] items-center gap-2 text-[12.5px]">
            <span className="truncate">{name}</span>
            <span className="h-3 overflow-hidden rounded-full bg-surface"><span className="block h-full rounded-full bg-navy" style={{ width: `${(v / 5) * 100}%` }} /></span>
            <span className="text-right font-bold tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecommenderMock() {
  return (
    <div className="rounded-2xl bg-white p-4 text-ink">
      <div className="flex justify-between gap-3 text-[12.5px] font-bold">
        <span>Review sentiment → product recommendation</span>
        <span className="text-muted">illustrative</span>
      </div>
      <div className="mt-3 flex flex-col gap-2 text-[13px]">
        {[
          ['“Barangnya bagus, pengiriman cepat”', 'Positive'],
          ['“Kualitas kurang sesuai deskripsi”', 'Negative'],
        ].map(([t, s]) => (
          <div key={t} className="flex items-center justify-between gap-3 rounded-xl bg-surface px-3 py-2">
            <span className="min-w-0 truncate italic">{t}</span>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${s === 'Positive' ? 'bg-accent text-navy' : 'bg-navy text-white'}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ledger = [
  { d: '12 Okt', t: 'Sumbangan · Anggota A', p: 'Santunan sakit', v: '+500.000', in: true },
  { d: '10 Okt', t: 'Penyaluran · biaya rumah sakit', p: 'Santunan sakit', v: '−1.200.000', in: false },
  { d: '03 Okt', t: 'Sumbangan · Anggota B', p: 'Renovasi musala', v: '+750.000', in: true },
];

export function CashLedgerMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white text-ink shadow-[0_20px_40px_rgba(20,40,75,.18)]">
      <div className="flex justify-between gap-3 bg-navy px-4 py-3 text-[13px] font-bold text-white">
        <span>Kas Keluarga · Beranda</span>
        <span className="font-medium opacity-75">dummy data</span>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs text-muted">Saldo saat ini</div>
            <div className="text-2xl font-extrabold tabular-nums text-navy">Rp 8.450.000</div>
          </div>
          <div className="min-w-[180px] flex-1 sm:max-w-[240px]">
            <div className="flex justify-between text-xs font-bold">
              <span>Renovasi musala</span>
              <span className="tabular-nums text-muted">62%</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface" role="img" aria-label="Program progress 62 percent of target">
              <span className="block h-full rounded-full bg-accent" style={{ width: '62%' }} />
            </div>
          </div>
        </div>
        {!compact && (
          <div className="mt-4 border-t border-line">
            {ledger.map((r) => (
              <div key={r.t} className="grid grid-cols-[48px_1fr_auto] items-center gap-3 border-b border-surface py-2 text-[13px]">
                <span className="text-xs text-muted">{r.d}</span>
                <span className="min-w-0">
                  <span className="block truncate font-bold">{r.t}</span>
                  <span className="block truncate text-xs text-muted">{r.p}</span>
                </span>
                <span className={`font-extrabold tabular-nums ${r.in ? 'text-navy' : 'text-blue'}`}>{r.v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`flex aspect-[16/10] w-full items-center justify-center rounded-3xl border-[1.5px] border-dashed border-blue-soft bg-surface p-6 text-center text-sm font-semibold text-muted ${className}`}>
      [ {label} ]
    </div>
  );
}

export function ProjectVisual({ visual, compact = false, fill = false }: { visual?: Visual; compact?: boolean; fill?: boolean }) {
  const ph = fill ? 'aspect-auto h-[210px]' : '';
  if (!visual) return <Placeholder label="Screenshot coming soon" className={ph} />;
  if (visual.type === 'image')
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={visual.src} alt={visual.alt} loading="lazy" className={`w-full rounded-2xl border border-line bg-white ${fill ? 'h-[210px] object-cover object-left-top' : ''}`} />;
  if (visual.type === 'placeholder') return <Placeholder label={visual.label} className={ph} />;
  switch (visual.name) {
    case 'branch-summary':
      return <BranchSummaryMock withLog={!compact} />;
    case 'market-bars':
      return <MarketBarsMock />;
    case 'on-time':
      return <OnTimeMock />;
    case 'aircraft':
      return <AircraftMock />;
    case 'recommender':
      return <RecommenderMock />;
    case 'cash-ledger':
      return <CashLedgerMock compact={compact} />;
  }
}
