// ===== SECTION 7: SENTIMIENTO CIUDADANO =====
const { useState: stUseState } = React;

function SentimientoSection({ openSignal }) {
  const s = window.DATA.sentiment;
  const [selected, setSelected] = stUseState("Seguridad");
  const cur = s.topics.find(t => t.name === selected) || s.topics[0];

  return (
    <div className="p-6 space-y-5 fade-up">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="serif text-[28px] text-navy leading-tight">Sentimiento ciudadano</h1>
          <p className="text-[13px] text-navy-300 mt-1">Lectura emocional de la conversación pública · últimos 30 días</p>
        </div>
        <div className="flex items-center gap-2">
          {["24h","7 días","30 días","90 días"].map((p, i) => (
            <button key={p} className={`smallcaps px-3 py-1.5 rounded ${i===2 ? "bg-brand text-cream-50" : "bg-cream-100 text-navy-300 hover:bg-cream-200"}`}>{p}</button>
          ))}
        </div>
      </div>

      {/* Top: temperature + timeline */}
      <div className="grid grid-cols-[300px_1fr] gap-5">
        <Panel title="Temperatura general" subtitle="Promedio ponderado por volumen">
          <Thermometer score={57}/>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <div><div className="num text-[18px] text-forest font-semibold">52%</div><div className="text-[10px] text-navy-300">positivo</div></div>
            <div><div className="num text-[18px] text-navy font-semibold">32%</div><div className="text-[10px] text-navy-300">neutro</div></div>
            <div><div className="num text-[18px] text-wine font-semibold">16%</div><div className="text-[10px] text-navy-300">negativo</div></div>
          </div>
        </Panel>

        <Panel title="Evolución del sentimiento" subtitle="Eventos clave marcados en la línea temporal">
          <TimelineChart series={s.timeline}/>
        </Panel>
      </div>

      {/* Topics + detail */}
      <div className="grid grid-cols-[1fr_400px] gap-5">
        <Panel title="Temas en conversación" subtitle="Volumen · sentimiento · tendencia">
          <div className="space-y-2.5">
            {s.topics.map(t => (
              <button
                key={t.name}
                onClick={() => setSelected(t.name)}
                className={`w-full text-left p-3 rounded border transition-all ${selected === t.name ? "bg-cream-100 border-brand-200" : "bg-cream-50 border-cream-300 hover:border-brand-100"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] text-navy font-medium">{t.name}</span>
                    <span className="text-[10px] text-navy-300 num">vol {t.vol}</span>
                    <span className="text-[11px] text-navy-300">{t.trend}</span>
                  </div>
                  <div className="text-[10px] text-navy-300 italic line-clamp-1 max-w-[400px]">"{t.quote}"</div>
                </div>
                <SentimentBar pos={t.pos} neu={t.neu} neg={t.neg}/>
              </button>
            ))}
          </div>
        </Panel>

        <Panel title={`Detalle — ${cur.name}`} subtitle="Composición y voces representativas">
          <div className="mb-4">
            <SentimentBar pos={cur.pos} neu={cur.neu} neg={cur.neg} big/>
            <div className="flex justify-between text-[11px] text-navy-300 mt-2 num">
              <span className="text-forest">{cur.pos}% +</span>
              <span>{cur.neu}% neutro</span>
              <span className="text-wine">{cur.neg}% −</span>
            </div>
          </div>
          <div className="space-y-3">
            <Quote tone="positive" quote="Si presentan plan con presupuesto y cronograma, me sumo." source="@vecino_lima_norte · X"/>
            <Quote tone="mixed" quote="Suena bien, pero ya hemos escuchado lo mismo otras veces." source="grupo Facebook SJL Unidos"/>
            <Quote tone="negative" quote="Sin acciones concretas en mi distrito, son solo promesas." source="@critica_lima · TikTok"/>
          </div>
        </Panel>
      </div>

      {/* Top conversations */}
      <Panel title="Conversaciones más activas" subtitle="Hilos y temas con mayor tracción esta semana">
        <table className="w-full text-[13px]">
          <thead className="text-navy-300 border-b border-cream-300">
            <tr>
              <th className="text-left py-2 smallcaps">Tema</th>
              <th className="text-left py-2 smallcaps">Origen</th>
              <th className="text-left py-2 smallcaps">Sentimiento</th>
              <th className="text-left py-2 smallcaps">Estado</th>
              <th className="text-right py-2 smallcaps"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200">
            {s.topConvos.map((c, i) => (
              <tr key={i} className="hover:bg-cream-100">
                <td className="py-3 text-navy font-medium">{c.topic}</td>
                <td className="text-navy-300">{c.origin}</td>
                <td>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: c.sentiment === "positivo" ? "#2D5A27" : c.sentiment === "mixto" ? "#D4A847" : "#8B1A2E" }}/>
                    <span className="text-[12px] text-navy">{c.sentiment}</span>
                  </span>
                </td>
                <td>
                  <Badge kind={c.status === "Activa" ? "MUY ACTIVO" : "BAJO"}>{c.status}</Badge>
                </td>
                <td className="text-right">
                  {c.related && (
                    <button onClick={() => openSignal(c.related)} className="text-[12px] text-navy hover:text-wine inline-flex items-center gap-1">
                      Ver señal <Icon name="arrow" size={12}/>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function Thermometer({ score }) {
  const color = sentimentColor(score);
  return (
    <div className="flex items-center justify-center py-2">
      <div className="relative w-[160px] h-[180px]">
        <svg viewBox="0 0 160 180" className="w-full h-full">
          <defs>
            <linearGradient id="thermo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2D5A27"/>
              <stop offset="50%" stopColor="#D4A847"/>
              <stop offset="100%" stopColor="#8B1A2E"/>
            </linearGradient>
          </defs>
          {/* tube */}
          <rect x="70" y="14" width="20" height="120" rx="10" fill="#EFEAE1"/>
          <rect x="70" y="14" width="20" height="120" rx="10" fill="url(#thermo)" opacity="0.4"/>
          {/* filled level */}
          {(() => {
            const fillH = (score / 100) * 110;
            const fillY = 14 + 110 - fillH + 6;
            return <rect x="74" y={fillY} width="12" height={fillH} rx="6" fill={color}/>;
          })()}
          {/* bulb */}
          <circle cx="80" cy="150" r="22" fill={color}/>
          {/* ticks */}
          {[0,1,2,3,4].map(i => (
            <g key={i}>
              <line x1="58" y1={20 + i*28} x2="64" y2={20 + i*28} stroke="#7A89AA" strokeWidth="1"/>
              <text x="42" y={24 + i*28} fontSize="10" fill="#7A89AA" fontFamily="IBM Plex Mono">{100 - i*25}</text>
            </g>
          ))}
          <text x="80" y="155" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FDFBF7" fontFamily="IBM Plex Mono">{score}</text>
        </svg>
      </div>
    </div>
  );
}

function TimelineChart({ series }) {
  const w = 720, h = 220, pad = 30;
  const min = Math.min(...series.map(s => s.s)) - 2;
  const max = Math.max(...series.map(s => s.s)) + 2;
  const range = max - min || 1;
  const pts = series.map((d, i) => {
    const x = pad + (i / (series.length - 1)) * (w - pad * 2);
    const y = h - pad - ((d.s - min) / range) * (h - pad * 2);
    return { ...d, x, y };
  });
  const path = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");
  const area = `${path} L${pts[pts.length-1].x},${h-pad} L${pts[0].x},${h-pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A1810" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#2A1810" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* grid */}
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={pad} x2={w-pad} y1={pad + i * (h-pad*2)/4} y2={pad + i * (h-pad*2)/4} stroke="#EFEAE1" strokeWidth="1"/>
      ))}
      <path d={area} fill="url(#area)"/>
      <path d={path} fill="none" stroke="#2A1810" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={p.ev ? 5 : 3} fill={p.ev ? "#8B1A2E" : "#2A1810"} stroke="#FDFBF7" strokeWidth="1.5"/>
          {p.ev && (
            <>
              <line x1={p.x} y1={p.y-8} x2={p.x} y2={pad+8} stroke="#8B1A2E" strokeWidth="0.8" strokeDasharray="2,2"/>
              <text x={p.x} y={pad+2} textAnchor="middle" fontSize="9" fill="#8B1A2E" fontFamily="DM Sans" fontWeight="600">{p.ev}</text>
            </>
          )}
          <text x={p.x} y={h-pad+15} textAnchor="middle" fontSize="10" fill="#7A89AA" fontFamily="IBM Plex Mono">{p.d}</text>
        </g>
      ))}
    </svg>
  );
}

function SentimentBar({ pos, neu, neg, big }) {
  const total = pos + neu + neg;
  return (
    <div className={`flex w-full ${big ? "h-3" : "h-2"} rounded-full overflow-hidden`}>
      <div style={{ width: `${(pos/total)*100}%`, background: "#2D5A27" }}/>
      <div style={{ width: `${(neu/total)*100}%`, background: "#C8C0AF" }}/>
      <div style={{ width: `${(neg/total)*100}%`, background: "#8B1A2E" }}/>
    </div>
  );
}

function Quote({ tone, quote, source }) {
  const c = tone === "positive" ? "border-forest bg-forest-50" : tone === "mixed" ? "border-amber2 bg-amber2-50" : "border-wine bg-wine-50";
  return (
    <div className={`p-3 border-l-2 rounded-r ${c}`}>
      <div className="serif text-[14px] text-navy italic leading-snug mb-1">"{quote}"</div>
      <div className="text-[10.5px] text-navy-300 num">{source}</div>
    </div>
  );
}

window.SentimientoSection = SentimientoSection;
