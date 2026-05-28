// ===== SECTION: LEGADO PATERNO =====
const { useState: legUseState, useRef: legUseRef, useEffect: legUseEffect } = React;

function LegadoSection() {
  const L = window.DATA.memoria.legacy;
  const [tab, setTab] = legUseState("doctrina");
  const tabs = [
    { k: "doctrina",  l: "Doctrina operativa" },
    { k: "trayec",    l: "Trayectoria" },
    { k: "obras",     l: "Obras y territorio" },
    { k: "hoy",       l: "Aplicación al hoy" },
    { k: "archivo",   l: "Archivo y testigos" },
  ];

  return (
    <div className="fade-up">
      <LegadoHero identity={L.identity}/>
      <div className="sticky top-[64px] z-20 bg-cream-100/95 backdrop-blur border-b border-cream-300">
        <div className="px-6 flex gap-1 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={`px-4 py-3 text-[13px] border-b-2 transition-colors whitespace-nowrap ${
                tab === t.k ? "border-wine text-navy font-medium" : "border-transparent text-navy-300 hover:text-navy"
              }`}
            >{t.l}</button>
          ))}
        </div>
      </div>
      <div className="p-6 space-y-6">
        {tab === "doctrina" && <DoctrinaTab L={L}/>}
        {tab === "trayec"   && <TrayectoriaTab L={L}/>}
        {tab === "obras"    && <ObrasTab L={L}/>}
        {tab === "hoy"      && <AplicacionTab L={L}/>}
        {tab === "archivo"  && <ArchivoTab L={L}/>}
      </div>
    </div>
  );
}

/* ────────── HERO ────────── */
function LegadoHero({ identity }) {
  return (
    <div className="bg-brand-700 text-cream-50 px-6 pt-8 pb-7 relative overflow-hidden">
      {/* faint background pattern */}
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: "repeating-linear-gradient(45deg, #FDFBF7 0 1px, transparent 1px 18px)",
      }}/>
      <div className="relative grid grid-cols-[180px_1fr_280px] gap-8 items-start">
        {/* Portrait */}
        <div className="aspect-[3/4] rounded-sm bg-cream-50/8 border border-cream-50/20 flex flex-col items-center justify-center text-cream-100/35 text-[10px] uppercase tracking-wider">
          <Icon name="legacy" size={42} className="mb-2 opacity-50"/>
          <span>Retrato histórico</span>
          <span className="text-cream-100/25 mt-0.5 normal-case tracking-normal">[archivo familiar]</span>
        </div>
        {/* Identity */}
        <div>
          <div className="smallcaps text-cream-100/55 mb-3">Referencia operativa · Figura histórica</div>
          <h1 className="serif text-[42px] leading-[1.05] mb-1 font-semibold">{identity.name}</h1>
          <div className="text-[14px] text-cream-100/70 italic mb-1">"{identity.epithet}"</div>
          <div className="text-[12px] text-cream-100/55 num mb-5">{identity.years}</div>
          <p className="text-[14px] text-cream-100/90 leading-relaxed max-w-xl mb-4">
            {identity.identityLine}
          </p>
          <ul className="space-y-1 text-[12px] text-cream-100/75">
            {identity.roles.map((r, i) => (
              <li key={i} className="flex gap-2"><span className="text-cream-100/40">·</span>{r}</li>
            ))}
          </ul>
        </div>
        {/* Quick stats */}
        <div className="bg-cream-50/8 border border-cream-50/15 rounded p-4 space-y-3 backdrop-blur">
          <div className="smallcaps text-cream-100/55 pb-2 border-b border-cream-50/10">Activos del legado</div>
          <HeroStat n="07" l="obras emblemáticas documentadas"/>
          <HeroStat n="15" l="hitos en línea de vida"/>
          <HeroStat n="06" l="testigos vivos disponibles"/>
          <HeroStat n="7,022" l="piezas de archivo catalogadas" />
          <HeroStat n="21" l="departamentos con eco directo" color="text-amber2-100"/>
          <div className="pt-3 mt-1 border-t border-cream-50/10">
            <div className="text-[11px] text-cream-100/55 mb-1.5 smallcaps">Estado del expediente</div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber2 animate-pulse"/>
              <span className="text-[12px] text-cream-50">Activo · auditado 14 abr</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroStat({ n, l, color }) {
  return (
    <div className="flex items-baseline gap-2.5">
      <div className={`num text-[20px] font-semibold ${color || "text-cream-50"} min-w-[44px]`}>{n}</div>
      <div className="text-[11.5px] text-cream-100/70 leading-tight">{l}</div>
    </div>
  );
}

/* ────────── DOCTRINA ────────── */
function DoctrinaTab({ L }) {
  const [active, setActive] = legUseState(0);
  const principle = L.doctrina[active];
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h2 className="serif text-[26px] text-navy">Doctrina operativa</h2>
        <p className="text-[13px] text-navy-300 mt-1 max-w-3xl">
          Siete principios destilados de cuatro décadas de archivo. No son citas — son reglas de acción. Cada uno con una decisión operativa equivalente para hoy.
        </p>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-5">
        {/* Principle list */}
        <div className="space-y-1.5">
          {L.doctrina.map((d, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-full text-left p-3 rounded border transition-colors ${
                i === active ? "bg-cream-50 border-wine-300 shadow-card" : "bg-cream-100 border-cream-300 hover:bg-cream-50"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="num text-[11px] text-wine font-semibold">{d.n}</span>
                <span className={`smallcaps text-[9.5px] px-1.5 py-0.5 rounded ${weightBadge(d.weight)}`}>{d.weight}</span>
              </div>
              <div className={`serif text-[15px] leading-tight ${i === active ? "text-navy" : "text-navy-300"}`}>{d.title}</div>
            </button>
          ))}
        </div>

        {/* Active principle expanded */}
        <div className="space-y-5">
          <div className="bg-cream-50 border border-cream-300 rounded-lg shadow-panel p-6">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="serif text-[58px] text-wine leading-none num font-semibold">{principle.n}</span>
              <div>
                <div className="smallcaps text-navy-300">Principio {active+1} de 7</div>
                <h3 className="serif text-[28px] text-navy leading-tight">{principle.title}</h3>
              </div>
            </div>
            <p className="text-[15px] text-navy leading-relaxed mb-5 max-w-2xl">{principle.desc}</p>
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-cream-200">
              <div>
                <div className="smallcaps text-navy-300 mb-1">Peso</div>
                <div className="text-[13px] text-navy capitalize">{principle.weight}</div>
              </div>
              <div>
                <div className="smallcaps text-navy-300 mb-1">Origen documentado</div>
                <div className="text-[13px] text-navy">{["Programa de estabilización · 1990","Captura de A. Guzmán · 12 sep 1992","INFES y electrificación rural · 1993-99","Inauguraciones VRAEM, Pichari, Tahuamanu","Slogan «Honradez, Tecnología y Trabajo» · 1990","FONCODES · núcleos ejecutores 1991-2000","Mensajes presidenciales · indicadores semanales"][active]}</div>
              </div>
              <div>
                <div className="smallcaps text-navy-300 mb-1">Aplica hoy a</div>
                <div className="text-[13px] text-navy">{["Reformas estructurales impopulares pero necesarias","Crisis de inseguridad — extorsión y sicariato","Plan de mil obras pequeñas en los 24 departamentos","Visitas a VRAEM, sierra sur y selva amazónica","Comunicación pública sin retórica ni adornos","Mesas vecinales con presupuesto directo","Reportes semanales con cifras verificables"][active]}</div>
              </div>
            </div>
          </div>

          {/* Estilo communicativo */}
          <div className="bg-cream-50 border border-cream-300 rounded-lg shadow-panel p-6">
            <div className="smallcaps text-navy-300 mb-2">Estilo comunicativo · resumen</div>
            <p className="serif italic text-[17px] text-navy leading-snug mb-5 max-w-3xl">"{L.style}"</p>
            <div className="grid grid-cols-2 gap-3">
              {L.styleDetail.map((s, i) => (
                <div key={i} className="border-l-2 border-amber2 pl-3 py-1">
                  <div className="smallcaps text-amber2 text-[10px]">{s.aspect}</div>
                  <div className="text-[12.5px] text-navy mt-0.5 leading-snug">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function weightBadge(w) {
  if (w === "fundacional") return "bg-wine text-cream-50";
  if (w === "operativa")   return "bg-brand text-cream-50";
  if (w === "estilística") return "bg-forest text-cream-50";
  return "bg-navy-300 text-cream-50";
}

/* ────────── TRAYECTORIA ────────── */
function TrayectoriaTab({ L }) {
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h2 className="serif text-[26px] text-navy">Trayectoria</h2>
        <p className="text-[13px] text-navy-300 mt-1 max-w-3xl">
          Línea de vida operativa, frases registradas en archivo público y los momentos que marcaron generaciones locales.
        </p>
      </div>

      {/* Timeline */}
      <Panel title="Línea de vida" subtitle="12 hitos verificados — anclajes para anécdota o referencia">
        <div className="relative pl-6 border-l-2 border-cream-300">
          {L.timeline.map((t, i) => (
            <div key={i} className="relative pb-5 last:pb-0">
              <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-cream-50 border-2 border-wine"/>
              <div className="flex items-baseline gap-3 mb-1">
                <span className="num text-[15px] text-wine font-semibold min-w-[44px]">{t.year}</span>
                <span className="serif text-[17px] text-navy">{t.title}</span>
              </div>
              <p className="text-[13px] text-navy-300 leading-relaxed max-w-2xl">{t.desc}</p>
            </div>
          ))}
        </div>
      </Panel>

      {/* Quotes + Moments side by side */}
      <div className="grid grid-cols-[1fr_1fr] gap-5">
        <Panel title="Frases en archivo" subtitle="Citas verificadas con fecha y lugar — base para referencias y testimoniales">
          <div className="space-y-3">
            {L.quotes.map((q, i) => (
              <figure key={i} className="bg-cream-100 border-l-2 border-wine pl-4 pr-3 py-3 rounded-r">
                <blockquote className="serif italic text-[15.5px] text-navy leading-snug">"{q.text}"</blockquote>
                <figcaption className="text-[11px] text-navy-300 num mt-2 smallcaps">— {q.where}</figcaption>
              </figure>
            ))}
          </div>
        </Panel>

        <Panel title="Momentos que marcaron" subtitle="Hechos no inaugurales — alto poder narrativo, sensibilidad al uso">
          <div className="space-y-3">
            {L.moments.map((m, i) => (
              <div key={i} className="p-3 rounded bg-cream-100 border border-cream-300 relative">
                <div className="absolute top-3 right-3">
                  <span className={`smallcaps text-[9px] px-1.5 py-0.5 rounded ${m.impact === "alto" ? "bg-wine text-cream-50" : "bg-amber2 text-cream-50"}`}>
                    {m.impact === "alto" ? "Alto eco" : "Medio eco"}
                  </span>
                </div>
                <div className="serif text-[16px] text-navy pr-16 leading-tight">{m.title}</div>
                <p className="text-[12px] text-navy-300 leading-relaxed mt-1.5">{m.desc}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ────────── OBRAS Y TERRITORIO ────────── */
function ObrasTab({ L }) {
  const SECTOR_ICONS_LOCAL = {
    Seguridad: "shield", Economía: "money", Salud: "heart",
    Educación: "book", Infraestructura: "build", Social: "heart",
  };
  const [selSector, setSelSector] = legUseState(null);
  const sectors = [...new Set(L.works.map(w => w.sector))];
  const visible = selSector ? L.works.filter(w => w.sector === selSector) : L.works;
  const touchedRegions = new Set(L.works.flatMap(w => w.regions || []));
  const filteredRegions = new Set((selSector ? L.works.filter(w => w.sector === selSector) : L.works).flatMap(w => w.regions || []));
  const peru = window.DATA.peru;

  return (
    <div className="space-y-6 fade-up">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="serif text-[26px] text-navy">Obras y territorio</h2>
          <p className="text-[13px] text-navy-300 mt-1 max-w-3xl">
            Siete obras emblemáticas documentadas con anclaje territorial. {touchedRegions.size} departamentos con eco directo.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setSelSector(null)} className={`smallcaps px-2.5 py-1.5 rounded ${!selSector ? "bg-brand text-cream-50" : "bg-cream-100 text-navy-300 hover:bg-cream-200"}`}>Todos</button>
          {sectors.map(s => (
            <button key={s} onClick={() => setSelSector(s)} className={`smallcaps px-2.5 py-1.5 rounded ${selSector === s ? "bg-brand text-cream-50" : "bg-cream-100 text-navy-300 hover:bg-cream-200"}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[1fr_360px] gap-5">
        {/* Works table */}
        <Panel title="Obras documentadas" subtitle={`${visible.length} obras · ordenadas cronológicamente`}>
          <table className="w-full text-[13px]">
            <thead className="text-navy-300">
              <tr className="border-b border-cream-300">
                <th className="text-left py-2 smallcaps">Sector</th>
                <th className="text-left py-2 smallcaps">Título</th>
                <th className="text-left py-2 smallcaps">Lugar</th>
                <th className="text-left py-2 smallcaps">Año</th>
                <th className="text-left py-2 smallcaps">Impacto</th>
                <th className="text-left py-2 smallcaps">Ángulo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {visible.map((w, i) => (
                <tr key={i} className="hover:bg-cream-100">
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name={SECTOR_ICONS_LOCAL[w.sector] || "book"} size={14}/> {w.sector}
                    </span>
                  </td>
                  <td className="text-navy font-medium">{w.title}</td>
                  <td className="text-navy-300">{w.where}</td>
                  <td className="text-navy-300 num">{w.year}</td>
                  <td className="text-navy-300">{w.who}</td>
                  <td className="text-navy text-[12px] max-w-[260px] leading-snug">{w.angle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        {/* Mini map */}
        <Panel title="Mapa del legado" subtitle="Departamentos con obras directas">
          <div className="bg-cream-100 rounded border border-cream-300 p-2">
            <svg viewBox="0 0 380 600" className="w-full" style={{ maxHeight: 480 }}>
              {peru.map(d => {
                const touched = filteredRegions.has(d.id);
                return (
                  <g key={d.id}>
                    <path
                      d={d.path}
                      fill={touched ? "#8B1A2E" : "#E8E2D9"}
                      fillOpacity={touched ? 0.88 : 0.65}
                      stroke="#FDFBF7"
                      strokeWidth="0.7"
                      strokeLinejoin="round"
                    />
                    {touched && (
                      <text x={d.cx} y={d.cy} textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#FDFBF7" style={{ paintOrder: "stroke", stroke: "#8B1A2E", strokeWidth: 1.6, strokeLinejoin: "round" }}>{d.name}</text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-wine"/><span className="text-navy">Eco directo ({filteredRegions.size})</span></div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-cream-300"/><span className="text-navy-300">Sin obras</span></div>
          </div>
          <div className="mt-3 pt-3 border-t border-cream-200 text-[11px] text-navy-300 leading-relaxed">
            La distribución del eco confirma anclaje territorial real: norte cajamarquino, sierra sur y centro andino. Costa central limeña fuera del mapa familiar — punto a considerar al invocar el legado en Lima.
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ────────── APLICACIÓN AL HOY ────────── */
function AplicacionTab({ L }) {
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h2 className="serif text-[26px] text-navy">Aplicación al hoy</h2>
        <p className="text-[13px] text-navy-300 mt-1 max-w-3xl">
          Cada decisión histórica con su traducción operativa en la coyuntura actual, insights de lectura semanal y los riesgos al invocar el legado fuera de contexto.
        </p>
      </div>

      {/* Modern translation table */}
      <Panel title="Traducción al hoy" subtitle="Mapeo curado · % de similitud calculado contra coyuntura activa">
        <div className="grid grid-cols-[280px_1fr_60px_1fr_70px] gap-4 py-2 border-b border-cream-300 text-navy-300 smallcaps text-[10.5px]">
          <div>Decisión histórica</div>
          <div>Patrón identificado</div>
          <div className="text-center">→</div>
          <div>Equivalente operativo hoy</div>
          <div className="text-right">Similitud</div>
        </div>
        <div className="divide-y divide-cream-200">
          {L.modern.map((m, i) => (
            <div key={i} className="grid grid-cols-[280px_1fr_60px_1fr_70px] gap-4 py-4 items-center">
              <div className="text-[13px] text-navy leading-snug">{m.historical}</div>
              <div className="text-[12px] text-navy-300 italic leading-snug">{["Decisión técnica impopular sostenida con comunicación de resultados medibles","Resultado primero, comunicado después · cero filtraciones","Cobertura territorial distribuida sobre monumentalidad concentrada","Entrega trimestral sostenida en lugar de evento inaugural único","Presencia física en territorios donde el Estado no llegaba","Asignación de recursos directo a la comunidad, sin intermediarios","Manejo de crisis con planificación silenciosa, comunicación post-resultado"][i]}</div>
              <div className="text-center text-wine"><Icon name="arrow" size={20}/></div>
              <div className="text-[13px] text-navy leading-snug">{m.today}</div>
              <div className="text-right">
                <div className="num text-[20px] font-semibold" style={{ color: similarityColor(m.similarity) }}>{m.similarity}%</div>
                <div className="text-[9.5px] text-navy-300 smallcaps">similitud</div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-[1fr_1fr] gap-5">
        {/* Insights */}
        <Panel title="Insights de la semana" subtitle="Lecturas operativas del archivo aplicables hoy">
          <div className="space-y-3">
            {L.insights.map((ins, i) => (
              <div key={i} className="p-4 bg-cream-100 border-l-2 border-amber2 rounded-r">
                <p className="text-[13px] text-navy mb-2 leading-relaxed italic">"{ins.obs}"</p>
                <div className="flex items-baseline gap-2 pt-2 border-t border-cream-200">
                  <span className="smallcaps text-forest text-[10px] shrink-0">Acción</span>
                  <span className="text-[12.5px] text-navy">{ins.action}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Risks */}
        <Panel title="Riesgos al invocarlo" subtitle="Trampas conocidas — leer antes de cualquier mención pública">
          <div className="space-y-2.5">
            {L.risks.map((r, i) => (
              <div key={i} className="p-3.5 rounded bg-wine-50 border border-wine-100 relative">
                <div className="absolute top-3 right-3">
                  <span className={`smallcaps text-[9px] px-1.5 py-0.5 rounded text-cream-50 ${r.severity === "alto" ? "bg-wine" : "bg-amber2"}`}>{r.severity}</span>
                </div>
                <div className="flex items-start gap-2 pr-16">
                  <Icon name="bell" size={14} className="text-wine mt-0.5 shrink-0"/>
                  <div>
                    <div className="serif text-[15.5px] text-navy leading-tight">{r.title}</div>
                    <div className="text-[12px] text-navy-300 mt-1 leading-relaxed">{r.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* CTA */}
      <div className="bg-navy text-cream-50 rounded-lg p-6 grid grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <div className="smallcaps text-cream-100/55 mb-1">Próxima acción sugerida</div>
          <div className="serif text-[20px] leading-tight">Pieza propositiva ancladá en la doctrina de «obra distribuida» — recorrido por tres escuelas INFES rehabilitadas en Cajamarca, Apurímac y Loreto, registrado durante la semana del 5 al 9 de junio.</div>
        </div>
        <div className="flex gap-2">
          <Button variant="wine" size="lg">Llevar al simulador</Button>
          <Button variant="ghost" size="md" className="text-cream-50 border border-cream-50/20">Más tarde</Button>
        </div>
      </div>
    </div>
  );
}

function similarityColor(v) {
  if (v >= 85) return "#2D5A27";
  if (v >= 70) return "#C48414";
  return "#6B5544";
}

/* ────────── ARCHIVO Y TESTIGOS ────────── */
function ArchivoTab({ L }) {
  const total = L.archive.reduce((a, b) => a + b.count, 0);
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h2 className="serif text-[26px] text-navy">Archivo y testigos</h2>
        <p className="text-[13px] text-navy-300 mt-1 max-w-3xl">
          El activo no replicable: <span className="num text-navy">{total.toLocaleString("es-PE")}</span> piezas de archivo catalogadas y <span className="num text-navy">{L.witnesses.length}</span> personas con testimonio vivo. Cada uno vale por mil clips de campaña.
        </p>
      </div>

      {/* Archive items */}
      <Panel title="Archivo material" subtitle="Inventario consolidado · diferentes estados de digitalización">
        <div className="grid grid-cols-3 gap-3">
          {L.archive.map((a, i) => (
            <div key={i} className="p-4 bg-cream-100 border border-cream-300 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <div className="smallcaps text-navy-300">{a.kind}</div>
                <span className="num text-[22px] text-navy font-semibold">{a.count.toLocaleString("es-PE")}</span>
              </div>
              <div className="text-[12px] text-navy leading-snug">{a.where}</div>
              <div className="text-[11px] text-amber2 mt-2 italic">{a.note}</div>
              <div className="mt-3 pt-3 border-t border-cream-200 flex items-center justify-between text-[11px]">
                <span className="text-navy-300">Estado</span>
                <ArchiveProgress kind={a.kind}/>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Witnesses */}
      <Panel title="Testigos vivos" subtitle="Personas que trabajaron directamente con él — voz primaria, no glosa">
        <div className="grid grid-cols-2 gap-3">
          {L.witnesses.map((w, i) => (
            <div key={i} className="p-4 bg-cream-50 border border-cream-300 rounded flex gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                <span className="serif text-[18px] text-brand-700 font-semibold">{w.name.split(" ").map(p => p[0]).slice(0,2).join("")}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="serif text-[16px] text-navy leading-tight">{w.name}</div>
                <div className="smallcaps text-navy-300 text-[10px] mt-0.5">{w.role}</div>
                <div className="text-[12px] text-navy mt-2 leading-snug">{w.note}</div>
                <div className="flex gap-2 mt-3">
                  <button className="text-[11px] text-wine hover:underline smallcaps">Agendar</button>
                  <span className="text-cream-300">·</span>
                  <button className="text-[11px] text-navy-300 hover:underline smallcaps">Ver historial</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-5 bg-cream-50 border border-cream-300 rounded">
          <div className="smallcaps text-navy-300 mb-2">Acceso al archivo</div>
          <p className="text-[13px] text-navy leading-relaxed mb-3">El acceso completo está restringido a tres personas del equipo. Cualquier extracción requiere doble validación.</p>
          <Button variant="secondary" size="sm">Solicitar acceso</Button>
        </div>
        <div className="p-5 bg-cream-50 border border-cream-300 rounded">
          <div className="smallcaps text-navy-300 mb-2">Plan de digitalización</div>
          <p className="text-[13px] text-navy leading-relaxed mb-3">412 cartas y 57 horas de audio pendientes. Estimación: 4 meses al ritmo actual.</p>
          <Button variant="secondary" size="sm">Ver cronograma</Button>
        </div>
        <div className="p-5 bg-wine-50 border border-wine-100 rounded">
          <div className="smallcaps text-wine mb-2">Sensibilidad alta</div>
          <p className="text-[13px] text-navy leading-relaxed mb-3">Tres testimonios requieren preparación previa con asesoría legal antes de uso público.</p>
          <Button variant="ghost" size="sm">Protocolo</Button>
        </div>
      </div>
    </div>
  );
}

function ArchiveProgress({ kind }) {
  const pct = { "Fotografía": 62, "Audio": 15, "Video": 48, "Discursos": 88, "Documentos": 34, "Objetos": 12 }[kind] ?? 0;
  return (
    <div className="flex items-center gap-2 flex-1 ml-3">
      <div className="flex-1 h-1 bg-cream-300 rounded overflow-hidden">
        <div className="h-full bg-forest" style={{ width: `${pct}%` }}/>
      </div>
      <span className="num text-[10px] text-navy-300">{pct}%</span>
    </div>
  );
}

window.LegadoSection = LegadoSection;
