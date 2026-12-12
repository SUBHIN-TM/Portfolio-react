import type { PreviewKind } from '../../data/projects';

/**
 * Illustrated UI sketches for projects without public screenshots
 * (company work is private). Pure CSS/SVG, themed by the accent variables,
 * so they cost no image downloads.
 */

const panel = 'rounded-lg border border-white/10 bg-white/[0.04]';
const line = (w: string, o = 0.18) => (
  <div className="h-1.5 rounded-full" style={{ width: w, background: `rgb(255 255 255 / ${o})` }} />
);

function Window({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-[9px] text-white/35">{title}</span>
      </div>
      <div className="min-h-0 flex-1 p-3">{children}</div>
    </div>
  );
}

function Bars({ values }: { values: number[] }) {
  return (
    <div className="flex h-full items-end gap-1.5">
      {values.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-t"
          style={{
            height: `${v}%`,
            background: `linear-gradient(to top, rgb(var(--accent) / 0.85), rgb(var(--cyber) / 0.7))`,
            opacity: 0.55 + (i % 3) * 0.15,
          }}
        />
      ))}
    </div>
  );
}

function Hrms() {
  return (
    <Window title="portal / dashboard">
      <div className="flex h-full gap-2">
        <div className={`${panel} hidden w-1/5 flex-col gap-2 p-2 sm:flex`}>
          {['70%', '55%', '80%', '60%', '45%'].map((w, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm" style={{ background: i === 0 ? 'rgb(var(--accent))' : 'rgb(255 255 255 / 0.2)' }} />
              {line(w, i === 0 ? 0.4 : 0.15)}
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            <div className={`${panel} p-2`}>
              <p className="text-gradient-accent text-sm font-bold leading-none">300+</p>
              <p className="mt-1 text-[8px] text-white/40">Employees</p>
            </div>
            {['Attendance', 'Tasks'].map((l) => (
              <div key={l} className={`${panel} space-y-1.5 p-2`}>
                {line('60%', 0.35)}
                <p className="text-[8px] text-white/40">{l}</p>
              </div>
            ))}
          </div>
          <div className={`${panel} flex-1 space-y-2 p-2`}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded-full bg-white/15" />
                {line(['40%', '55%', '35%', '48%'][i])}
                <span
                  className="ml-auto h-3 w-10 shrink-0 rounded-full"
                  style={{ background: i % 2 ? 'rgb(var(--cyber) / 0.35)' : 'rgb(var(--accent) / 0.35)' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

function Analytics() {
  return (
    <Window title="student / progress">
      <div className="flex h-full flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <div className={`${panel} flex items-center gap-2 p-2`}>
            <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="5" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgb(var(--accent))" strokeWidth="5" strokeDasharray="62 88" strokeLinecap="round" />
            </svg>
            <div className="space-y-1">
              <p className="text-xs font-bold text-white">72%</p>
              {line('3rem', 0.15)}
            </div>
          </div>
          <div className={`${panel} p-2`}>
            <svg viewBox="0 0 100 36" className="h-9 w-full" preserveAspectRatio="none">
              <polyline
                points="0,30 15,24 30,26 45,15 60,18 75,8 100,4"
                fill="none"
                stroke="rgb(var(--cyber))"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
        <div className={`${panel} flex-1 p-2`}>
          <Bars values={[40, 62, 48, 75, 58, 86, 70, 92]} />
        </div>
      </div>
    </Window>
  );
}

function FormBuilder() {
  return (
    <Window title="forms / new">
      <div className="flex h-full gap-2">
        <div className={`${panel} flex flex-1 flex-col gap-2 p-2.5`}>
          {['38%', '52%', '30%'].map((w, i) => (
            <div key={i} className="space-y-1">
              {line(w, 0.3)}
              <div className="h-4 rounded border border-white/15 bg-white/[0.03]" />
            </div>
          ))}
          <div className="mt-auto h-5 w-20 rounded-md" style={{ background: 'rgb(var(--accent))' }} />
        </div>
        <div className="flex w-[38%] flex-col gap-2">
          <div className={`${panel} grid flex-1 grid-cols-5 gap-0.5 p-2`}>
            {Array.from({ length: 25 }, (_, i) => (
              <span key={i} className="rounded-[1px]" style={{ background: [0, 2, 4, 6, 8, 10, 12, 14, 18, 20, 22, 24, 1, 15].includes(i) ? 'rgb(255 255 255 / 0.75)' : 'transparent' }} />
            ))}
          </div>
          <div className="flex gap-1.5">
            {['XLS', 'PDF'].map((t) => (
              <span key={t} className="flex-1 rounded-md border border-white/15 py-1 text-center font-mono text-[8px] text-white/60">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

function MapView() {
  return (
    <Window title="live / route-12">
      <div className="relative h-full overflow-hidden rounded-lg border border-white/10 bg-[#0b1220]">
        {/* map grid */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 200 120">
          {[20, 45, 70, 95].map((y) => (
            <path key={y} d={`M0 ${y} Q 100 ${y + 8} 200 ${y - 4}`} stroke="rgb(255 255 255 / 0.06)" strokeWidth="3" fill="none" />
          ))}
          {[30, 80, 130, 175].map((x) => (
            <path key={x} d={`M${x} 0 L ${x + 10} 120`} stroke="rgb(255 255 255 / 0.06)" strokeWidth="3" fill="none" />
          ))}
          <path
            d="M15 100 C 45 95, 50 60, 85 58 S 130 30, 185 22"
            stroke="rgb(var(--accent))"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="5 4"
          />
          {[[15, 100], [85, 58], [185, 22]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" fill="#05060a" stroke="rgb(255 255 255 / 0.7)" strokeWidth="1.5" />
          ))}
          <circle cx="118" cy="42" r="10" fill="rgb(var(--cyber) / 0.2)" />
          <circle cx="118" cy="42" r="5" fill="rgb(var(--cyber))" />
        </svg>
        <div className="absolute bottom-2 left-2 rounded-md border border-white/10 bg-ink-900/95 px-2 py-1">
          <p className="text-[9px] font-semibold text-white">Bus 12 · on route</p>
          <p className="text-[8px] text-white/45">18 boarded · ETA 6 min</p>
        </div>
      </div>
    </Window>
  );
}

function Mobile() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-4">
      {[0, 1].map((p) => (
        <div
          key={p}
          className={`flex h-full max-h-[15rem] w-[30%] max-w-[8.5rem] flex-col gap-1.5 rounded-[1.25rem] border border-white/15 bg-ink-900 p-2 shadow-2xl ${p ? 'mt-8' : ''}`}
        >
          <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
          <div
            className="h-14 shrink-0 rounded-lg"
            style={{ background: 'linear-gradient(135deg, rgb(var(--accent) / 0.7), rgb(var(--cyber) / 0.5))' }}
          />
          {line('70%', 0.35)}
          {line('50%')}
          <div className="mt-1 space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${panel} flex items-center gap-1.5 p-1.5`}>
                <span className="h-3.5 w-3.5 shrink-0 rounded-md bg-white/15" />
                {line(['60%', '45%', '55%'][i])}
              </div>
            ))}
          </div>
          <div className="mt-auto flex justify-around border-t border-white/10 pt-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full" style={{ background: i === 0 ? 'rgb(var(--accent))' : 'rgb(255 255 255 / 0.2)' }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Ai() {
  return (
    <Window title="ask your documents">
      <div className="flex h-full flex-col gap-2">
        <div className="ml-auto max-w-[70%] rounded-lg rounded-br-sm px-2.5 py-1.5 text-[9px] text-white" style={{ background: 'rgb(var(--accent) / 0.8)' }}>
          What is the leave policy for new joiners?
        </div>
        <div className={`${panel} max-w-[85%] space-y-1.5 rounded-bl-sm p-2.5`}>
          {line('90%', 0.3)}
          {line('75%', 0.3)}
          {line('55%', 0.3)}
          <div className="flex gap-1 pt-1">
            {['policy.pdf · p4', 'handbook.pdf · p12'].map((s) => (
              <span key={s} className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[7px] text-white/50">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-1.5">
          {line('50%', 0.12)}
          <span className="ml-auto font-mono text-[8px] text-white/40">local · ollama</span>
        </div>
      </div>
    </Window>
  );
}

function Shop() {
  return (
    <Window title="store / shoes">
      <div className="flex h-full flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-md border border-white/10 bg-white/[0.03] p-1.5">{line('35%', 0.12)}</div>
          <span className="flex items-center gap-1 rounded-md px-2 py-1 text-[8px] font-semibold text-white" style={{ background: 'rgb(var(--accent))' }}>
            Cart · 2
          </span>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-2">
          {['₹2,499', '₹3,199', '₹1,899'].map((price, i) => (
            <div key={price} className={`${panel} flex flex-col gap-1.5 p-1.5`}>
              <div
                className="min-h-0 flex-1 rounded-md"
                style={{
                  background:
                    i === 1
                      ? 'linear-gradient(135deg, rgb(var(--cyber) / 0.55), rgb(var(--accent) / 0.4))'
                      : 'linear-gradient(135deg, rgb(var(--accent) / 0.55), rgb(var(--cyber) / 0.35))',
                }}
              />
              {line('70%', 0.3)}
              <p className="text-[9px] font-bold text-white">{price}</p>
              <div className="h-3.5 rounded border border-white/15 text-center text-[7px] leading-[0.85rem] text-white/60">Add to cart</div>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function Learn() {
  return (
    <Window title="preppilot / lesson">
      <div className="flex h-full gap-2">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 9 }, (_, i) => (
              <span
                key={i}
                className="h-1 flex-1 rounded-full"
                style={{ background: i < 2 ? 'rgb(52 211 153)' : i === 2 ? 'rgb(var(--accent))' : 'rgb(255 255 255 / 0.12)' }}
              />
            ))}
          </div>
          <div className={`${panel} flex-1 space-y-1.5 p-2.5`}>
            <p className="text-[9px] font-semibold text-white">Think of it like…</p>
            {line('92%', 0.2)}
            <div className="flex items-center gap-1">
              {line('30%', 0.2)}
              <span className="rounded-sm px-0.5 text-[7px] text-white/80" style={{ borderBottom: '1px dotted rgb(var(--accent))' }}>
                call stack
              </span>
              {line('28%', 0.2)}
            </div>
            <div className="w-[70%] rounded-md border border-white/10 bg-ink-900 p-1.5">
              <p className="text-[7px] font-semibold text-white/85">list of functions running now</p>
              <div className="mt-1">{line('85%', 0.15)}</div>
            </div>
          </div>
        </div>
        <div className="flex w-[34%] flex-col gap-2">
          <div className={`${panel} flex-1 space-y-1.5 p-2`}>
            <p className="text-[8px] text-white/45">Flashcard</p>
            {line('90%', 0.3)}
            {line('60%', 0.3)}
          </div>
          <div className="grid grid-cols-3 gap-1">
            {['rgb(248 113 113 / 0.45)', 'rgb(251 191 36 / 0.45)', 'rgb(52 211 153 / 0.5)'].map((c) => (
              <span key={c} className="h-3.5 rounded" style={{ border: `1px solid ${c}` }} />
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

const views: Record<PreviewKind, () => JSX.Element> = {
  learn: Learn,
  shop: Shop,
  hrms: Hrms,
  analytics: Analytics,
  form: FormBuilder,
  map: MapView,
  mobile: Mobile,
  ai: Ai,
};

export default function ProjectPreview({ kind }: { kind: PreviewKind }) {
  const View = views[kind];
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center p-5 sm:p-7"
      style={{
        background:
          'radial-gradient(circle at 30% 20%, rgb(var(--accent) / 0.22), transparent 55%), radial-gradient(circle at 80% 90%, rgb(var(--cyber) / 0.16), transparent 50%)',
      }}
    >
      <div className="h-full max-h-[20rem] w-full max-w-[36rem]">
        <View />
      </div>
    </div>
  );
}
