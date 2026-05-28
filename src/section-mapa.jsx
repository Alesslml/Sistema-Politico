// ===== SECTION 3: MAPA DEPARTAMENTAL =====
const { useState: mUseState, useEffect: mUseEffect, useRef: mUseRef } = React;

function MapaSection() {
  const [selected, setSelected] = mUseState("LIM");
  const [zoneView, setZoneView] = mUseState(null);
  const [showLabels, setShowLabels] = mUseState(true);
  const [mapReady, setMapReady] = mUseState(false);
  const [mapError, setMapError] = mUseState(null);
  const mapRef = mUseRef(null);
  const leafletMap = mUseRef(null);
  const layersRef = mUseRef({});
  const peru = window.DATA.peru;

  const groups = {
    NORTE:  ["TUM", "PIU", "LAM", "CAJ", "AMA", "LOR", "LIB", "SMA"],
    CENTRO: ["ANC", "HCO", "UCA", "PAS", "JUN", "LIM", "CAL", "HUV", "ICA"],
    SUR:    ["AYA", "APU", "CUS", "MDD", "PUN", "ARE", "MOQ", "TAC"],
  };

  const selDept = peru.find(p => p.id === selected);
  const detail = window.DATA.peruDetail[selected] || window.DATA.peruDetailDefault;
  if (selDept) detail.score = selDept.s;

  // Initialize map
  mUseEffect(() => {
    if (!mapRef.current || leafletMap.current) return;
    
    const timer = setTimeout(() => {
      if (typeof L === 'undefined') {
        setMapError('Leaflet no cargó. Verifica que lib/leaflet.js exista.');
        return;
      }

      try {
        const map = L.map(mapRef.current, {
          center: [-9.19, -75.52],
          zoom: 5.5,
          zoomControl: false,
          attributionControl: false,
          dragging: true,
          doubleClickZoom: false,
          scrollWheelZoom: true,
          touchZoom: true,
          boxZoom: false,
          keyboard: false,
        });

        leafletMap.current = map;

        // Use local Peru GeoJSON
        const geojson = window.PERU_GEOJSON;
        
        if (geojson && geojson.features) {
          geojson.features.forEach(feature => {
            const deptId = feature.properties.DEPARTMENT;
            const dept = peru.find(p => p.id === deptId);

            if (dept && feature.geometry) {
              const layer = L.geoJSON(feature, {
                style: () => ({
                  fillColor: sentimentColor(dept.s),
                  fillOpacity: 0.85,
                  color: '#2A1810',
                  weight: 1,
                  opacity: 1,
                }),
                onEachFeature: (f, l) => {
                  layersRef.current[deptId] = l;

                  l.on('click', () => setSelected(deptId));
                  l.on('mouseover', () => {
                    l.setStyle({ weight: 2, fillOpacity: 1 });
                    if (deptId !== selected) l.bringToFront();
                  });
                  l.on('mouseout', () => {
                    l.setStyle({
                      weight: deptId === selected ? 2 : 1,
                      fillOpacity: deptId === selected ? 1 : 0.85,
                    });
                  });
                }
              }).addTo(map);
            }
          });
        }
        
        setMapReady(true);
      } catch (err) {
        console.error('Error initializing map:', err);
        setMapError(err.message || 'Error desconocido al inicializar el mapa');
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      if (leafletMap.current) {
        try {
          leafletMap.current.remove();
          leafletMap.current = null;
        } catch (e) {}
      }
    };
  }, []);

  // Update styling on selection/zone change
  mUseEffect(() => {
    if (!leafletMap.current || !mapReady) return;

    Object.entries(layersRef.current).forEach(([deptId, layer]) => {
      const inView = !zoneView || groups[zoneView]?.includes(deptId);
      const active = deptId === selected;
      const dept = peru.find(p => p.id === deptId);

      if (dept && layer) {
        try {
          layer.setStyle({
            fillColor: sentimentColor(dept.s),
            fillOpacity: inView ? (active ? 1 : 0.85) : 0.15,
            weight: active ? 2 : 1,
            color: active ? '#2A1810' : '#FDFBF7',
          });
        } catch (e) {
          console.error('Error updating layer style:', e);
        }
      }
    });
  }, [selected, zoneView, peru, mapReady]);

  return (
    <div className="p-6 grid grid-cols-[1fr_420px] gap-6 fade-up">
      {/* Map */}
      <Panel
        title="Sentimiento por departamento"
        subtitle="24 departamentos + Provincia Constitucional del Callao · datos en tiempo real"
        right={<Legend/>}
      >
        <div className="bg-cream-100 rounded border border-cream-300 relative overflow-hidden" style={{ height: 620 }}>
          {/* Leaflet map container */}
          <div ref={mapRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
            {!mapReady && !mapError && (
              <div className="absolute inset-0 flex items-center justify-center bg-cream-100">
                <div className="text-center">
                  <div className="text-navy-300 font-semibold mb-2">Cargando mapa...</div>
                </div>
              </div>
            )}
            {mapError && (
              <div className="absolute inset-0 flex items-center justify-center bg-cream-100">
                <div className="text-center max-w-xs">
                  <div className="text-wine-300 font-semibold mb-2">Error al cargar el mapa</div>
                  <div className="text-[12px] text-navy-300">{mapError}</div>
                </div>
              </div>
            )}
          </div>

          {/* Macroregion toggle */}
          <div className="absolute top-4 left-4 z-10 flex gap-1 bg-cream-50 p-1 rounded border border-cream-300 shadow-card pointer-events-auto">
            {[
              { k: null, l: "Todo el Perú" },
              { k: "NORTE", l: "Norte" },
              { k: "CENTRO", l: "Centro" },
              { k: "SUR", l: "Sur" },
            ].map(g => (
              <button
                key={g.l}
                onClick={() => setZoneView(g.k)}
                className={`smallcaps px-2.5 py-1.5 rounded transition-colors ${zoneView === g.k ? "bg-brand text-cream-50" : "text-navy-300 hover:bg-cream-100"}`}
              >{g.l}</button>
            ))}
          </div>

          {/* View / layer panel */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 bg-cream-50 p-2 rounded border border-cream-300 shadow-card min-w-[140px] pointer-events-auto">
            <div className="smallcaps text-navy-300">Capa</div>
            <button className="text-[11px] text-navy px-2 py-1 rounded bg-cream-200 text-left">Sentimiento</button>
            <button className="text-[11px] text-navy-300 px-2 py-1 rounded hover:bg-cream-100 text-left">Actividad rival</button>
            <button className="text-[11px] text-navy-300 px-2 py-1 rounded hover:bg-cream-100 text-left">Cobertura propia</button>
            <div className="border-t border-cream-200 mt-1 pt-2 flex items-center gap-2">
              <span className={`chk ${showLabels ? "on" : ""}`} onClick={() => setShowLabels(s => !s)}/>
              <span className="text-[11px] text-navy-300">Etiquetas</span>
            </div>
          </div>

          {/* Help footnote */}
          <div className="absolute bottom-4 left-4 z-10 px-3 py-2 bg-cream-50 border border-cream-300 rounded shadow-card text-[11px] text-navy-300 max-w-[220px] pointer-events-auto">
            Haz clic en cualquier departamento para ver el detalle. Color = sentimiento ciudadano del día.
          </div>

          {/* Quick stats */}
          <div className="absolute bottom-4 right-4 z-10 bg-cream-50 border border-cream-300 rounded shadow-card px-3 py-2 grid grid-cols-3 gap-3 pointer-events-auto">
            <Stat n={peru.length} l="depto + 1"/>
            <Stat n={peru.filter(d => d.s >= 55).length} l="positivos" color="#2D5A27"/>
            <Stat n={peru.filter(d => d.s < 45).length} l="críticos" color="#8B1A2E"/>
          </div>
        </div>

        {/* Macroregion narrative */}
        {zoneView && window.DATA.regionNarratives && window.DATA.regionNarratives[zoneView] && (
          <div className="mt-4 p-4 bg-cream-100 border border-cream-300 rounded">
            <div className="smallcaps text-navy-300 mb-2">
              Narrativa recomendada — Macroregión {zoneView}
              <span className="text-navy-200 ml-2 normal-case tracking-normal">· {groups[zoneView].length} departamentos</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-[11px] text-navy-300 mb-0.5">Tema</div>
                <div className="text-[13px] text-navy leading-snug">{window.DATA.regionNarratives[zoneView].theme}</div>
              </div>
              <div>
                <div className="text-[11px] text-navy-300 mb-0.5">Ángulo</div>
                <div className="text-[13px] text-navy leading-snug">{window.DATA.regionNarratives[zoneView].angle}</div>
              </div>
              <div>
                <div className="text-[11px] text-navy-300 mb-0.5">Evitar</div>
                <div className="text-[13px] text-wine-300 leading-snug">{window.DATA.regionNarratives[zoneView].avoid}</div>
              </div>
            </div>
          </div>
        )}
      </Panel>

      {/* Department detail */}
      <RegionDetail dept={selDept} detail={detail}/>
    </div>
  );
}

function Stat({ n, l, color }) {
  return (
    <div className="text-center">
      <div className="num text-[14px] font-semibold" style={{ color: color || "#2A1810" }}>{n}</div>
      <div className="text-[9px] text-navy-300 uppercase tracking-wide leading-tight">{l}</div>
    </div>
  );
}

function Legend() {
  const stops = [
    { s: 35, l: "Crítico" },
    { s: 45, l: "Bajo" },
    { s: 55, l: "Neutro" },
    { s: 65, l: "Positivo" },
    { s: 80, l: "Fuerte" },
  ];
  return (
    <div className="flex items-center gap-2">
      <span className="smallcaps text-navy-300 mr-1">Sentimiento</span>
      {stops.map(s => (
        <div key={s.l} className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm" style={{ background: sentimentColor(s.s) }}/>
          <span className="text-[10px] text-navy-300">{s.l}</span>
        </div>
      ))}
    </div>
  );
}

function RegionDetail({ dept, detail }) {
  if (!dept) return null;
  const isCallao = dept.id === "CAL";
  return (
    <div className="space-y-4 fade-up d1">
      <div className="bg-cream-50 border border-cream-300 rounded-lg shadow-panel overflow-hidden">
        <div className="px-5 pt-4 pb-3 border-b border-cream-300">
          <div className="flex items-end justify-between">
            <div>
              <div className="smallcaps text-navy-300 mb-1">{isCallao ? "Provincia Constitucional" : "Departamento seleccionado"}</div>
              <h2 className="serif text-[28px] text-navy leading-tight">{dept.name}</h2>
            </div>
            <div className="text-right">
              <div className="smallcaps text-navy-300">Sentimiento</div>
              <div className="flex items-baseline gap-1 justify-end">
                <span className="num text-[34px] font-semibold" style={{ color: sentimentColor(dept.s) }}>{dept.s}</span>
                <span className="text-navy-200">/100</span>
              </div>
              <div className="text-[12px] text-forest">{detail.trend}</div>
            </div>
          </div>
          <div className="mt-3">
            <MiniSpark values={detail.history} w={360} h={36} color={sentimentColor(dept.s)}/>
            <div className="flex justify-between text-[10px] text-navy-300 mt-0.5 num">
              <span>4 sem atrás</span><span>3 sem</span><span>2 sem</span><span>1 sem</span><span>Hoy</span>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <Block label="Preocupaciones principales">
            <ul className="space-y-1.5">
              {detail.concerns.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-navy">
                  <span className="num text-[10px] text-navy-200 mt-1">0{i+1}</span> {c}
                </li>
              ))}
            </ul>
          </Block>
          <Block label="Narrativa dominante">
            <p className="text-[13px] text-navy italic leading-relaxed">"{detail.narrative}"</p>
          </Block>
          <Block label="Actividad rival">
            <p className="text-[13px] text-navy">{detail.rivals}</p>
          </Block>
          <Block label="Recomendación de contenido">
            <p className="text-[13px] text-navy leading-relaxed">{detail.content}</p>
          </Block>
          <Block label="Próximos eventos cívicos">
            <div className="flex flex-wrap gap-1.5">
              {detail.events.map((e, i) => (
                <span key={i} className="text-[11px] px-2 py-1 bg-cream-100 border border-cream-300 rounded text-navy num">{e}</span>
              ))}
            </div>
          </Block>
          <div className="pt-3 border-t border-cream-200 flex gap-2">
            <Button variant="primary" size="md" className="flex-1 justify-center">Crear contenido departamental</Button>
            <Button variant="ghost" size="md">Ver historial</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ label, children }) {
  return (
    <div>
      <div className="smallcaps text-navy-300 mb-1.5">{label}</div>
      {children}
    </div>
  );
}

window.MapaSection = MapaSection;
