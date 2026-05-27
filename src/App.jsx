import { useState } from "react";

const STEPS = [
  { id: 1, title: "Dados da indicação", subtitle: "Quem você está indicando?" },
  { id: 2, title: "Hobbies & interesses", subtitle: "O que você curte fazer?" },
  { id: 3, title: "Lugares favoritos", subtitle: "Onde você costuma estar?" },
  { id: 4, title: "Presentes", subtitle: "O que te faz sorrir?" },
  { id: 5, title: "Resumo", subtitle: "Revise suas respostas" },
];

const HOBBIES = [
  "Academia / musculação", "Corrida / ciclismo", "Gastronomia",
  "Tecnologia", "Leitura", "Música", "Viagens", "Games",
  "Filmes / séries", "Arte / design", "Meditação / bem-estar", "Outros"
];

const LUGARES = [
  "Restaurantes finos", "Cafeterias", "Livrarias", "Lojas de esporte",
  "Cinemas", "Bares / baladas", "Shoppings", "Parques / natureza",
  "Spas / wellness", "Eventos / shows", "Outros"
];

const PRESENTES = [
  { value: "experiencia", label: "Experiências", desc: "Jantares, passeios, eventos especiais" },
  { value: "fisico", label: "Produtos físicos", desc: "Itens que ele/ela pode usar no dia a dia" },
  { value: "giftcard", label: "Gift cards digitais", desc: "Flexibilidade para escolher" },
  { value: "surpresa", label: "Surpresa total", desc: "Confio no gosto de vocês 😄" },
];

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  glow1: {
    position: "fixed", top: "-200px", left: "-200px",
    width: "600px", height: "600px", borderRadius: "50%",
    background: "radial-gradient(circle, rgba(67,56,202,0.15) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  glow2: {
    position: "fixed", bottom: "-200px", right: "-200px",
    width: "600px", height: "600px", borderRadius: "50%",
    background: "radial-gradient(circle, rgba(109,40,217,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  card: {
    width: "100%", maxWidth: "540px",
    background: "rgba(15,15,25,0.95)",
    border: "1px solid rgba(99,102,241,0.2)",
    borderRadius: "20px",
    padding: "2.5rem",
    position: "relative",
    backdropFilter: "blur(20px)",
    boxShadow: "0 0 60px rgba(67,56,202,0.1), 0 20px 60px rgba(0,0,0,0.5)",
  },
  logoRow: {
    display: "flex", alignItems: "center", gap: "10px", marginBottom: "2rem",
  },
  logoDot: {
    width: "32px", height: "32px", borderRadius: "8px",
    background: "linear-gradient(135deg, #4338ca, #7c3aed)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "16px",
  },
  logoText: {
    fontSize: "15px", fontWeight: "600", color: "#e0e0ff",
    letterSpacing: "0.02em",
  },
  progressWrap: { marginBottom: "2rem" },
  progressHeader: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginBottom: "8px",
  },
  progressLabel: { fontSize: "12px", color: "rgba(160,160,220,0.6)", letterSpacing: "0.05em" },
  progressTrack: {
    height: "3px", background: "rgba(99,102,241,0.15)",
    borderRadius: "2px", overflow: "hidden",
  },
  stepHeader: { marginBottom: "2rem" },
  stepNum: {
    fontSize: "11px", fontWeight: "600", letterSpacing: "0.1em",
    color: "#818cf8", textTransform: "uppercase", marginBottom: "6px",
  },
  stepTitle: {
    fontSize: "22px", fontWeight: "700", color: "#f0f0ff",
    marginBottom: "4px", lineHeight: 1.3,
  },
  stepSub: { fontSize: "14px", color: "rgba(160,160,220,0.6)" },
  label: {
    display: "block", fontSize: "13px", fontWeight: "500",
    color: "rgba(180,180,240,0.8)", marginBottom: "8px", letterSpacing: "0.01em",
  },
  required: { color: "#818cf8", marginLeft: "2px" },
  input: {
    width: "100%", padding: "12px 16px",
    background: "rgba(30,30,50,0.6)",
    border: "1px solid rgba(99,102,241,0.25)",
    borderRadius: "10px", color: "#e0e0ff",
    fontSize: "15px", outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    marginBottom: "1.25rem",
    boxSizing: "border-box",
  },
  checkGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr",
    gap: "8px", marginBottom: "1.25rem",
  },
  checkItem: (sel) => ({
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 14px",
    background: sel ? "rgba(99,102,241,0.15)" : "rgba(20,20,35,0.6)",
    border: sel ? "1px solid rgba(99,102,241,0.5)" : "1px solid rgba(99,102,241,0.15)",
    borderRadius: "10px", cursor: "pointer",
    transition: "all 0.15s", userSelect: "none",
  }),
  checkBox: (sel) => ({
    width: "18px", height: "18px", borderRadius: "5px", flexShrink: 0,
    background: sel ? "linear-gradient(135deg, #4338ca, #7c3aed)" : "transparent",
    border: sel ? "none" : "1.5px solid rgba(99,102,241,0.4)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "11px", color: "white",
  }),
  checkLabel: { fontSize: "13px", color: "rgba(220,220,255,0.85)", lineHeight: 1.3 },
  radioGrid: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "1.25rem" },
  radioItem: (sel) => ({
    display: "flex", alignItems: "center", gap: "14px",
    padding: "14px 18px",
    background: sel ? "rgba(99,102,241,0.12)" : "rgba(20,20,35,0.6)",
    border: sel ? "1px solid rgba(99,102,241,0.45)" : "1px solid rgba(99,102,241,0.15)",
    borderRadius: "12px", cursor: "pointer",
    transition: "all 0.15s", userSelect: "none",
  }),
  radioDot: (sel) => ({
    width: "20px", height: "20px", borderRadius: "50%", flexShrink: 0,
    border: sel ? "2px solid #818cf8" : "2px solid rgba(99,102,241,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center",
  }),
  radioInner: { width: "10px", height: "10px", borderRadius: "50%", background: "#818cf8" },
  radioText: { flex: 1 },
  radioLabel: { fontSize: "14px", fontWeight: "500", color: "#e0e0ff", marginBottom: "2px" },
  radioDesc: { fontSize: "12px", color: "rgba(160,160,220,0.5)" },
  otherInput: {
    width: "100%", padding: "10px 14px", marginTop: "8px",
    background: "rgba(30,30,50,0.6)",
    border: "1px solid rgba(99,102,241,0.25)",
    borderRadius: "8px", color: "#e0e0ff", fontSize: "14px", outline: "none",
    boxSizing: "border-box",
  },
  btnRow: { display: "flex", gap: "10px", marginTop: "2rem" },
  btnPrimary: {
    flex: 1, padding: "14px",
    background: "linear-gradient(135deg, #4338ca, #7c3aed)",
    border: "none", borderRadius: "12px",
    color: "white", fontSize: "15px", fontWeight: "600",
    cursor: "pointer", transition: "opacity 0.2s, transform 0.1s",
    letterSpacing: "0.01em",
  },
  btnSecondary: {
    padding: "14px 20px",
    background: "rgba(99,102,241,0.1)",
    border: "1px solid rgba(99,102,241,0.25)",
    borderRadius: "12px", color: "#818cf8",
    fontSize: "15px", fontWeight: "500", cursor: "pointer",
    transition: "all 0.2s",
  },
  summarySection: { marginBottom: "1.5rem" },
  summaryTitle: {
    fontSize: "11px", fontWeight: "600", letterSpacing: "0.08em",
    color: "#818cf8", textTransform: "uppercase", marginBottom: "8px",
    borderBottom: "1px solid rgba(99,102,241,0.15)", paddingBottom: "6px",
  },
  summaryRow: {
    display: "flex", justifyContent: "space-between",
    padding: "6px 0", borderBottom: "1px solid rgba(99,102,241,0.06)",
  },
  summaryKey: { fontSize: "13px", color: "rgba(160,160,220,0.6)" },
  summaryVal: { fontSize: "13px", color: "#e0e0ff", fontWeight: "500", textAlign: "right", maxWidth: "60%" },
  actionBtns: { display: "flex", flexDirection: "column", gap: "10px", marginTop: "1.5rem" },
  btnWhats: {
    padding: "14px", background: "linear-gradient(135deg, #16a34a, #15803d)",
    border: "none", borderRadius: "12px", color: "white",
    fontSize: "15px", fontWeight: "600", cursor: "pointer", letterSpacing: "0.01em",
  },
  btnCopy: {
    padding: "14px",
    background: "rgba(99,102,241,0.12)",
    border: "1px solid rgba(99,102,241,0.3)",
    borderRadius: "12px", color: "#818cf8",
    fontSize: "14px", fontWeight: "500", cursor: "pointer",
  },
  btnEdit: {
    padding: "12px",
    background: "transparent",
    border: "1px solid rgba(99,102,241,0.15)",
    borderRadius: "12px", color: "rgba(160,160,220,0.5)",
    fontSize: "13px", cursor: "pointer",
  },
  successIcon: { fontSize: "48px", textAlign: "center", marginBottom: "1rem" },
  tag: {
    display: "inline-block", fontSize: "12px", padding: "3px 10px",
    background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)",
    borderRadius: "20px", color: "#a5b4fc", margin: "2px",
  },
};

export default function FlowizeBriefing() {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    ind_nome: "", ind_tel: "", ind_insta: "",
    hobbies: [], hobbies_outro: "",
    lugares: [], lugares_outro: "",
    presente: "", presente_outro: "",
  });

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleArr = (k, v) => setForm(f => {
    const arr = f[k];
    return { ...f, [k]: arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v] };
  });

  const buildText = () => {
    const h = form.hobbies.join(", ") + (form.hobbies_outro ? `, ${form.hobbies_outro}` : "");
    const l = form.lugares.join(", ") + (form.lugares_outro ? `, ${form.lugares_outro}` : "");
    const p = form.presente === "outros" ? form.presente_outro : PRESENTES.find(x => x.value === form.presente)?.label || "";
    return `🤝 *Flowize Partners — Indicação*\n\n*Nome:* ${form.ind_nome}\n*WhatsApp:* ${form.ind_tel}\n*Instagram:* ${form.ind_insta}\n\n*Hobbies:* ${h}\n*Lugares:* ${l}\n*Presente ideal:* ${p}`;
  };

  const handleWhats = () => {
    const txt = encodeURIComponent(buildText());
    window.open(`https://wa.me/?text=${txt}`, "_blank");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canNext = () => {
    if (step === 1) return form.ind_nome && form.ind_tel && form.ind_insta;
    if (step === 2) return form.hobbies.length > 0;
    if (step === 3) return form.lugares.length > 0;
    if (step === 4) return !!form.presente;
    return true;
  };

  const displayHobbies = [...form.hobbies, ...(form.hobbies_outro ? [form.hobbies_outro] : [])];
  const displayLugares = [...form.lugares, ...(form.lugares_outro ? [form.lugares_outro] : [])];
  const displayPresente = form.presente === "outros" ? form.presente_outro : PRESENTES.find(x => x.value === form.presente)?.label || "";

  return (
    <div style={styles.root}>
      <div style={styles.glow1} />
      <div style={styles.glow2} />
      <div style={styles.card}>
        <div style={styles.logoRow}>
          <div style={styles.logoDot}>⚙️</div>
          <span style={styles.logoText}>Flowize Partners</span>
        </div>

        <div style={styles.progressWrap}>
          <div style={styles.progressHeader}>
            <span style={styles.progressLabel}>ETAPA {step} DE {STEPS.length}</span>
            <span style={styles.progressLabel}>{Math.round(progress)}%</span>
          </div>
          <div style={styles.progressTrack}>
            <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #4338ca, #7c3aed)", borderRadius: "2px", transition: "width 0.4s ease" }} />
          </div>
        </div>

        <div style={styles.stepHeader}>
          <div style={styles.stepNum}>{STEPS[step - 1].subtitle}</div>
          <div style={styles.stepTitle}>{STEPS[step - 1].title}</div>
        </div>

        {step === 1 && (
          <div>
            <label style={styles.label}>Nome completo<span style={styles.required}>*</span></label>
            <input style={styles.input} placeholder="Nome do indicado" value={form.ind_nome} onChange={e => set("ind_nome", e.target.value)} onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1)"; }} onBlur={e => { e.target.style.borderColor = "rgba(99,102,241,0.25)"; e.target.style.boxShadow = "none"; }} />
            <label style={styles.label}>WhatsApp<span style={styles.required}>*</span></label>
            <input style={styles.input} placeholder="(11) 99999-9999" value={form.ind_tel} onChange={e => set("ind_tel", e.target.value)} onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1)"; }} onBlur={e => { e.target.style.borderColor = "rgba(99,102,241,0.25)"; e.target.style.boxShadow = "none"; }} />
            <label style={styles.label}>Instagram<span style={styles.required}>*</span></label>
            <input style={{ ...styles.input, marginBottom: 0 }} placeholder="@usuario" value={form.ind_insta} onChange={e => set("ind_insta", e.target.value)} onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.6)"; e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1)"; }} onBlur={e => { e.target.style.borderColor = "rgba(99,102,241,0.25)"; e.target.style.boxShadow = "none"; }} />
          </div>
        )}

        {step === 2 && (
          <div>
            <label style={styles.label}>Selecione quantos quiser</label>
            <div style={styles.checkGrid}>
              {HOBBIES.filter(h => h !== "Outros").map(h => (
                <div key={h} style={styles.checkItem(form.hobbies.includes(h))} onClick={() => toggleArr("hobbies", h)}>
                  <div style={styles.checkBox(form.hobbies.includes(h))}>{form.hobbies.includes(h) ? "✓" : ""}</div>
                  <span style={styles.checkLabel}>{h}</span>
                </div>
              ))}
              <div style={styles.checkItem(form.hobbies.includes("Outros"))} onClick={() => toggleArr("hobbies", "Outros")}>
                <div style={styles.checkBox(form.hobbies.includes("Outros"))}>{form.hobbies.includes("Outros") ? "✓" : ""}</div>
                <span style={styles.checkLabel}>Outros</span>
              </div>
            </div>
            {form.hobbies.includes("Outros") && (
              <input style={styles.otherInput} placeholder="Qual hobby?" value={form.hobbies_outro} onChange={e => set("hobbies_outro", e.target.value)} />
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <label style={styles.label}>Selecione quantos quiser</label>
            <div style={styles.checkGrid}>
              {LUGARES.filter(l => l !== "Outros").map(l => (
                <div key={l} style={styles.checkItem(form.lugares.includes(l))} onClick={() => toggleArr("lugares", l)}>
                  <div style={styles.checkBox(form.lugares.includes(l))}>{form.lugares.includes(l) ? "✓" : ""}</div>
                  <span style={styles.checkLabel}>{l}</span>
                </div>
              ))}
              <div style={styles.checkItem(form.lugares.includes("Outros"))} onClick={() => toggleArr("lugares", "Outros")}>
                <div style={styles.checkBox(form.lugares.includes("Outros"))}>{form.lugares.includes("Outros") ? "✓" : ""}</div>
                <span style={styles.checkLabel}>Outros</span>
              </div>
            </div>
            {form.lugares.includes("Outros") && (
              <input style={styles.otherInput} placeholder="Qual lugar?" value={form.lugares_outro} onChange={e => set("lugares_outro", e.target.value)} />
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            <label style={styles.label}>Escolha uma opção</label>
            <div style={styles.radioGrid}>
              {PRESENTES.map(p => (
                <div key={p.value} style={styles.radioItem(form.presente === p.value)} onClick={() => set("presente", p.value)}>
                  <div style={styles.radioDot(form.presente === p.value)}>
                    {form.presente === p.value && <div style={styles.radioInner} />}
                  </div>
                  <div style={styles.radioText}>
                    <div style={styles.radioLabel}>{p.label}</div>
                    <div style={styles.radioDesc}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <div style={styles.summarySection}>
              <div style={styles.summaryTitle}>Indicação</div>
              <div style={styles.summaryRow}><span style={styles.summaryKey}>Nome</span><span style={styles.summaryVal}>{form.ind_nome}</span></div>
              <div style={styles.summaryRow}><span style={styles.summaryKey}>WhatsApp</span><span style={styles.summaryVal}>{form.ind_tel}</span></div>
              <div style={styles.summaryRow}><span style={styles.summaryKey}>Instagram</span><span style={styles.summaryVal}>{form.ind_insta}</span></div>
            </div>
            <div style={styles.summarySection}>
              <div style={styles.summaryTitle}>Hobbies</div>
              <div style={{ paddingTop: "4px" }}>{displayHobbies.map(h => <span key={h} style={styles.tag}>{h}</span>)}</div>
            </div>
            <div style={styles.summarySection}>
              <div style={styles.summaryTitle}>Lugares</div>
              <div style={{ paddingTop: "4px" }}>{displayLugares.map(l => <span key={l} style={styles.tag}>{l}</span>)}</div>
            </div>
            <div style={styles.summarySection}>
              <div style={styles.summaryTitle}>Presente ideal</div>
              <span style={styles.tag}>{displayPresente}</span>
            </div>
            <div style={styles.actionBtns}>
              <button style={styles.btnWhats} onClick={handleWhats}>📲 Enviar pelo WhatsApp</button>
              <button style={styles.btnCopy} onClick={handleCopy}>{copied ? "✓ Copiado!" : "📋 Copiar texto"}</button>
              <button style={styles.btnEdit} onClick={() => setStep(1)}>✏️ Editar respostas</button>
            </div>
          </div>
        )}

        {step < 5 && (
          <div style={styles.btnRow}>
            {step > 1 && (
              <button style={styles.btnSecondary} onClick={() => setStep(s => s - 1)}>← Voltar</button>
            )}
            <button
              style={{ ...styles.btnPrimary, opacity: canNext() ? 1 : 0.4, cursor: canNext() ? "pointer" : "not-allowed" }}
              onClick={() => canNext() && setStep(s => s + 1)}
            >
              {step === 4 ? "Ver resumo →" : "Continuar →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
