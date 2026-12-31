import WaffleNav from "@/components/WaffleNav";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#0b0b0e", color: "#f4f4f5" }}>
      <header style={{ borderBottom: "1px solid #23232a", background: "#0d0d11", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#f97316" }} />
          <strong style={{ fontSize: 15, letterSpacing: "0.02em" }}>SafeInver™ ShockAbsorb</strong>
          <span style={{ fontSize: 11, color: "#a1a1aa" }}>· Absorción Modular de Riesgo + Red Legal Local</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <WaffleNav current="safeinver-shockabsorb" />
          <a href="https://ubicated.com/tools/shockabsorb" style={{ padding: "8px 16px", borderRadius: 10, background: "#f97316", color: "#09090b", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
            Abrir Workspace
          </a>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: 1020, width: "100%", margin: "0 auto", padding: "64px 24px" }}>
        <span style={{ display: "inline-block", padding: "5px 14px", borderRadius: 999, border: "1px solid #f9731666", background: "#f9731618", color: "#f97316", fontSize: 12, fontWeight: 700 }}>
          App Independiente · Ecosistema Ubicated™ · Consumo: 4 cr
        </span>
        <h1 style={{ fontSize: 44, margin: "18px 0 14px", lineHeight: 1.12 }}>SafeInver™ ShockAbsorb</h1>
        <p style={{ fontSize: 17, color: "#a1a1aa", maxWidth: 720, lineHeight: 1.65 }}>Cobertura modular distinta a un seguro convencional: asegura únicamente el retorno de insumos/cartón, flete logístico o margen de utilidad, con bufetes locales internacionales para cobro y gestoría.</p>

        <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="https://ubicated.com/tools/shockabsorb" style={{ padding: "13px 24px", borderRadius: 12, background: "#f97316", color: "#09090b", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Entrar con SSO Ubicated™ →
          </a>
          <a href="https://ubicated.com/tools/billing" style={{ padding: "13px 24px", borderRadius: 12, border: "1px solid #303038", background: "#141418", color: "#fff", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
            Gestionar Créditos Unificados
          </a>
        </div>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Capacidades principales</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Capas seleccionables: Empaque/Cartón, Flete Logístico y/o Utilidad</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Asignación de bufete local en país destino (USA, MX, PE, CO, UE)</div>
            <div style={{ padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", fontSize: 13, color: "#d4d4d8", lineHeight: 1.5 }}>Liquidación paramétrica vinculada a evidencia de Logistics & Traceability</div>
          </div>
        </section>

        <section style={{ marginTop: 52 }}>
          <h2 style={{ fontSize: 18, marginBottom: 14 }}>Tools recomendadas para potenciar SafeInver™ ShockAbsorb</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
            <a href="https://safeinver.vercel.app/vault" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f97316" }}>SafeInver™ Vault</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>3 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Certificación KYB/AML obligatoria para activar la cobertura.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f97316" }}>Abrir herramienta →</span>
            </a>
            <a href="https://ubicated.com/tools/logistics" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f97316" }}>Logistics & Traceability</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>1 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Evidencia B/L, rutas y condiciones de carga en tiempo real.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f97316" }}>Abrir herramienta →</span>
            </a>
            <a href="https://wrapspv.vercel.app/desk" target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 18, borderRadius: 16, border: "1px solid #27272e", background: "#141418", color: "#fff", textDecoration: "none", gap: 10 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 14, color: "#f97316" }}>WrapSPV™ Desk</strong>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: "#232329", color: "#e4e4e7" }}>5 cr</span>
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 12, color: "#a1a1aa", lineHeight: 1.5 }}>Custodia de prima y liquidación fiduciaria por tramos.</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#f97316" }}>Abrir herramienta →</span>
            </a>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #23232a", padding: "24px", textAlign: "center", fontSize: 12, color: "#71717a" }}>
        SafeInver™ ShockAbsorb — Parte del ecosistema interoperable Ubicated™ · SSO + Créditos Unificados + Dropbox BYO Storage
      </footer>
    </div>
  );
}
