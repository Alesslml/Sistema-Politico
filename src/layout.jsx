// ===== LAYOUT: TopBar, Sidebar, Ticker, FloatingButton =====
const { useState: lUseState, useEffect: lUseEffect } = React;

function TopBar({ section, alertsActive, pending }) {
  const [now, setNow] = lUseState(new Date());
  lUseEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const lima = new Date(now.getTime() + (now.getTimezoneOffset() - 300) * 60000);
  const hh = String(lima.getHours()).padStart(2, "0");
  const mm = String(lima.getMinutes()).padStart(2, "0");
  const ss = String(lima.getSeconds()).padStart(2, "0");
  const dateStr = lima.toLocaleDateString("es-PE", { weekday: "short", day: "numeric", month: "short" });

  return (
    <header className="sticky top-0 z-30 bg-cream-50/95 backdrop-blur border-b border-cream-300">
      <div className="px-6 h-[64px] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col leading-none">
            <span className="serif text-[22px] tracking-tight text-navy font-semibold">COMMAND</span>
            <span className="text-[9px] tracking-[0.18em] text-navy-300 uppercase">Centro de Operaciones</span>
          </div>
          <div className="ml-2 pl-4 border-l border-cream-300">
            <div className="smallcaps text-navy-300">{section}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-cream-100 border border-cream-300 rounded">
            <div className="w-1.5 h-1.5 rounded-full bg-forest animate-pulse"/>
            <span className="num text-[13px] text-navy">{hh}:{mm}<span className="text-navy-200">:{ss}</span></span>
            <span className="smallcaps text-navy-300">Lima · {dateStr}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-cream-100 border border-cream-300 rounded">
            <span className="smallcaps text-navy-300">Momentum</span>
            <span className="num text-[14px] font-semibold text-navy">67</span>
            <span className="text-forest text-[12px]">↑6</span>
          </div>

          {alertsActive > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-wine rounded text-cream-50">
              <span className="w-1.5 h-1.5 rounded-full bg-cream-50 animate-pulse"/>
              <span className="smallcaps">Alerta Activa</span>
              <span className="num text-[12px] font-semibold">{alertsActive}</span>
            </div>
          )}

          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand rounded text-cream-50">
            <span className="num text-[14px] font-semibold">{pending}</span>
            <span className="smallcaps text-cream-100">piezas pendientes</span>
          </div>

          <div className="ml-2 w-9 h-9 rounded-full bg-cream-300 border border-cream-300 flex items-center justify-center">
            <span className="serif text-[14px] text-navy font-semibold">LC</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function Sidebar({ section, setSection }) {
  const items = [
    { key: "brief",       label: "Informe del día",       icon: "brief" },
    { key: "radar",       label: "Radar de reputación",   icon: "radar" },
    { key: "mapa",        label: "Mapa departamental",    icon: "map" },
    { key: "sim",         label: "Simulador de narrativa",icon: "sim" },
    { key: "contenido",   label: "Sala de contenido",     icon: "content" },
    { key: "memoria",     label: "Memoria estratégica",   icon: "memory" },
    { key: "legado",      label: "Legado paterno",        icon: "legacy" },
    { key: "sentimiento", label: "Sentimiento ciudadano", icon: "feels" },
    { key: "rivales",     label: "Inteligencia competitiva", icon: "rival" },
  ];
  return (
    <nav className="w-[232px] shrink-0 sticky top-[64px] bg-cream-50 border-r border-cream-300 py-4" style={{ height: "calc(100vh - 64px - 36px)" }}>
      <div className="px-4 mb-3 smallcaps text-navy-300">Navegación</div>
      <ul className="flex flex-col gap-0.5 px-2">
        {items.map((it) => {
          const active = section === it.key;
          return (
            <li key={it.key}>
              <button
                onClick={() => setSection(it.key)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded text-left transition-colors relative ${
                  active ? "bg-cream-100 text-navy" : "text-navy-300 hover:bg-cream-100 hover:text-navy"
                }`}
              >
                {active && <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-wine"/>}
                <Icon name={it.icon} size={17}/>
                <span className="text-[13px] font-medium">{it.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="absolute bottom-4 left-4 right-4 p-3 bg-cream-100 border border-cream-300 rounded">
        <div className="smallcaps text-navy-300 mb-1.5">Equipo activo</div>
        <div className="flex -space-x-1.5">
          {[
            { i: "LC", b: "bg-brand text-cream-50" },
            { i: "RM", b: "bg-wine text-cream-50" },
            { i: "JT", b: "bg-forest text-cream-50" },
            { i: "AV", b: "bg-amber2 text-cream-50" },
          ].map(({i,b}) => (
            <div key={i} className={`w-7 h-7 rounded-full border-2 border-cream-100 flex items-center justify-center ${b}`}>
              <span className="text-[10px] font-semibold">{i}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Ticker({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 h-[36px] bg-brand-700 text-cream-50 border-t border-brand-800 overflow-hidden flex items-center">
      <div className="shrink-0 px-4 h-full flex items-center bg-brand-800 border-r border-brand-800">
        <span className="w-1.5 h-1.5 rounded-full bg-wine-200 mr-2 animate-pulse"/>
        <span className="smallcaps">En vivo</span>
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="ticker-track flex whitespace-nowrap" style={{ width: 'max-content' }}>
          {doubled.map((t, i) => (
            <span key={i} className="px-6 text-[12px] inline-flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-cream-100/50"/>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FloatingButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-[52px] right-6 z-30 group flex items-center gap-2 pl-3 pr-4 py-3 bg-wine text-cream-50 rounded-full shadow-pop hover:bg-wine-500 transition-colors"
    >
      <span className="w-7 h-7 rounded-full bg-cream-50/15 flex items-center justify-center">
        <Icon name="plus" size={18}/>
      </span>
      <span className="smallcaps">Taller de narrativa</span>
    </button>
  );
}

Object.assign(window, { TopBar, Sidebar, Ticker, FloatingButton });
