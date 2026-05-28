// ===== TALLER DE NARRATIVA — Floating modal =====
const { useState: tmUseState, useEffect: tmUseEffect } = React;

function TallerModal({ open, onClose }) {
  const [stage, setStage] = tmUseState("INPUT"); // INPUT | THINKING | RESULT
  const [prompt, setPrompt] = tmUseState("Generar respuesta al clip viral del 2000 sobre formalización informal sin reactivar el material original");
  const [thinking, setThinking] = tmUseState([]);

  const thinkingSteps = [
    { label: "Consultando memoria estratégica...", note: "Encontrado: posición sobre formalización · 5 menciones previas" },
    { label: "Revisando crisis pasadas...", note: "Caso Ago 2024 — clip descontextualizado, similar contexto" },
    { label: "Cruzando con sentimiento ciudadano...", note: "Conversación juvenil sensible · TikTok 18–25 activos" },
    { label: "Analizando posiciones públicas previas...", note: "3 declaraciones alineadas · 1 con matiz" },
    { label: "Calibrando tono según legado paterno...", note: "Patrón: presencia, no respuesta defensiva" },
    { label: "Verificando ausencia de contradicciones...", note: "Sin conflicto detectado en propuesta actual" },
    { label: "Generando narrativa contextualizada...", note: "Reel + carrusel · contexto histórico breve" },
  ];

  function start() {
    setStage("THINKING");
    setThinking([]);
    let i = 0;
    const tick = () => {
      setThinking(prev => [...prev, thinkingSteps[i]]);
      i++;
      if (i < thinkingSteps.length) setTimeout(tick, 380);
      else setTimeout(() => setStage("RESULT"), 500);
    };
    setTimeout(tick, 220);
  }

  tmUseEffect(() => {
    if (open) {
      setStage("INPUT");
      setThinking([]);
    }
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} width={960}>
      {/* Header */}
      <header className="px-6 py-4 border-b border-cream-300 flex items-center justify-between bg-cream-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-wine text-cream-50 flex items-center justify-center">
            <Icon name="plus" size={18}/>
          </div>
          <div>
            <h2 className="serif text-[20px] text-navy leading-tight">Taller de narrativa</h2>
            <div className="text-[11px] text-navy-300">Pensamiento institucional en tiempo real — integra memoria, sentimiento y radar</div>
          </div>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-cream-100 hover:bg-cream-200 flex items-center justify-center text-navy">
          <Icon name="close" size={16}/>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {stage === "INPUT" && (
          <div className="p-7 space-y-5">
            <div>
              <div className="smallcaps text-navy-300 mb-2">¿Qué necesitas resolver?</div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                className="w-full text-[14px] bg-cream-100 border border-cream-300 rounded p-3 leading-relaxed focus:outline-none focus:border-brand-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="smallcaps text-navy-300 mb-2">Sugerencias rápidas</div>
                <div className="space-y-1.5">
                  {[
                    "Crear narrativa de contraste sobre empleo juvenil",
                    "Responder a clip antiguo sin reactivarlo",
                    "Construir mensaje para visita a Chosica",
                    "Generar contraste con López Aliaga sobre transporte",
                    "Mensaje de aniversario Combate de Iquique",
                  ].map(s => (
                    <button key={s} onClick={() => setPrompt(s)} className="block w-full text-left text-[12.5px] text-navy hover:bg-cream-100 rounded px-2 py-1.5">
                      → {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="smallcaps text-navy-300 mb-2">Contexto activo</div>
                  <div className="space-y-1.5 text-[12px]">
                    <Toggle on label="Memoria estratégica" detail="23 obras, 8 crisis, 12 posiciones"/>
                    <Toggle on label="Radar actual" detail="4 señales activas"/>
                    <Toggle on label="Sentimiento ciudadano" detail="últimos 30 días"/>
                    <Toggle on label="Legado paterno" detail="archivo histórico"/>
                    <Toggle label="Conversaciones internas" detail="reuniones de equipo · últimas 2 semanas"/>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-cream-200 flex justify-between items-center">
              <div className="text-[11px] text-navy-300">El taller consulta todas las fuentes activas antes de generar.</div>
              <Button variant="wine" size="lg" onClick={start} icon={<Icon name="arrow" size={14}/>}>Iniciar pensamiento</Button>
            </div>
          </div>
        )}

        {stage === "THINKING" && (
          <div className="p-7">
            <div className="smallcaps text-navy-300 mb-1">Consultando fuentes institucionales</div>
            <h3 className="serif text-[22px] text-navy mb-6">"{prompt}"</h3>
            <ul className="space-y-3">
              {thinking.map((t, i) => (
                <li key={i} className="flex items-start gap-3 fade-up">
                  <div className="w-6 h-6 rounded-full bg-forest text-cream-50 flex items-center justify-center shrink-0">
                    <Icon name="check" size={13}/>
                  </div>
                  <div className="flex-1">
                    <div className="text-[14px] text-navy font-medium">{t.label}</div>
                    <div className="text-[11.5px] text-navy-300">{t.note}</div>
                  </div>
                </li>
              ))}
              {thinking.length < thinkingSteps.length && (
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cream-200 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-brand animate-pulse"/>
                  </div>
                  <div className="text-[14px] text-navy-300">{thinkingSteps[thinking.length]?.label}</div>
                </li>
              )}
            </ul>
          </div>
        )}

        {stage === "RESULT" && <TallerResult prompt={prompt}/>}
      </div>

      {stage === "RESULT" && (
        <footer className="px-6 py-4 border-t border-cream-300 bg-cream-100 flex items-center justify-between">
          <Button variant="ghost" size="md" icon={<Icon name="regen" size={14}/>} onClick={() => setStage("INPUT")}>Re-trabajar</Button>
          <div className="flex gap-2">
            <Button variant="secondary" size="md" icon={<Icon name="save" size={14}/>}>Guardar como borrador</Button>
            <Button variant="primary" size="md">Enviar a Sala de contenido</Button>
            <Button variant="wine" size="md">Publicar ahora</Button>
          </div>
        </footer>
      )}
    </Modal>
  );
}

function Toggle({ label, detail, on }) {
  return (
    <div className="flex items-center gap-2 p-2 bg-cream-100 border border-cream-300 rounded">
      <span className={`w-8 h-4 rounded-full flex items-center transition-colors ${on ? "bg-forest justify-end" : "bg-cream-300 justify-start"}`}>
        <span className="w-3 h-3 rounded-full bg-cream-50 mx-0.5 shadow"/>
      </span>
      <div className="flex-1">
        <div className="text-[12px] text-navy">{label}</div>
        <div className="text-[10px] text-navy-300">{detail}</div>
      </div>
    </div>
  );
}

function TallerResult({ prompt }) {
  return (
    <div className="p-7 space-y-5">
      <div>
        <div className="smallcaps text-navy-300 mb-1">Respuesta generada</div>
        <h3 className="serif text-[20px] text-navy mb-2">Estrategia: no reactivar, contextualizar y avanzar</h3>
        <p className="text-[13.5px] text-navy leading-relaxed">
          Basado en el patrón histórico (crisis Ago 2024), la mejor respuesta es <strong>publicar pieza nueva con la posición actual en su contexto</strong>, sin mencionar ni el clip ni a quien lo difunde. La memoria muestra que toda respuesta directa al material original amplifica su alcance entre un 40–60%. El legado paterno refuerza la misma decisión: presencia y propuesta, no defensa reactiva.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-cream-100 border border-cream-300 rounded">
          <div className="smallcaps text-navy-300 mb-2">Reel propuesto · 22 seg</div>
          <p className="text-[13px] text-navy leading-relaxed">
            "Hay quien quiere debatir el pasado. Yo prefiero decirles cómo vamos a formalizar 800,000 microempresas en los primeros dos años — con incentivo, no con castigo."
          </p>
          <div className="flex items-center gap-2 mt-3 text-[10px] text-navy-300 num">
            <span>Tono: propositivo</span><span>·</span><span>Audiencia: 25–45</span><span>·</span><span>Riesgo: bajo</span>
          </div>
        </div>
        <div className="p-4 bg-cream-100 border border-cream-300 rounded">
          <div className="smallcaps text-navy-300 mb-2">Carrusel propuesto · 6 slides</div>
          <p className="text-[13px] text-navy leading-relaxed">
            Slides 1–2: cifras de informalidad hoy. Slide 3: la posición completa de 1998 — citada textual, no recortada. Slides 4–5: cuáles son las tres medidas concretas hoy. Slide 6: cronograma y plazo.
          </p>
          <div className="flex items-center gap-2 mt-3 text-[10px] text-navy-300 num">
            <span>Tono: documentado</span><span>·</span><span>Audiencia: 30–55</span><span>·</span><span>Riesgo: bajo</span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-brand text-cream-50 rounded">
        <div className="smallcaps text-cream-100/60 mb-2">Por qué funciona</div>
        <ul className="space-y-1.5 text-[12.5px]">
          <li className="flex gap-2"><Icon name="check" size={13} className="mt-0.5 text-forest-100"/>No nombra el clip original — no le da nuevo alcance</li>
          <li className="flex gap-2"><Icon name="check" size={13} className="mt-0.5 text-forest-100"/>Cita textual completa en carrusel desactiva la edición tendenciosa</li>
          <li className="flex gap-2"><Icon name="check" size={13} className="mt-0.5 text-forest-100"/>Avanza con propuesta concreta — quita el aire del debate retrospectivo</li>
          <li className="flex gap-2"><Icon name="check" size={13} className="mt-0.5 text-forest-100"/>Coincide con patrón histórico que sí funcionó en Agosto 2024</li>
        </ul>
      </div>

      <div>
        <div className="smallcaps text-navy-300 mb-2">Riesgos residuales</div>
        <ul className="space-y-1 text-[12.5px] text-navy">
          <li className="flex gap-2"><Icon name="bell" size={13} className="mt-0.5 text-amber2"/>Cuentas afines del rival podrían reactivar el clip — monitorear próximas 48h</li>
          <li className="flex gap-2"><Icon name="bell" size={13} className="mt-0.5 text-amber2"/>Si el reel supera 100K vistas, considerar entrevista breve para cerrar el ciclo</li>
        </ul>
      </div>
    </div>
  );
}

window.TallerModal = TallerModal;
