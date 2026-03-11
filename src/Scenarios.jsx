import { useState } from "react";
const CP = 49;
const font = "'Inter', -apple-system, sans-serif";

const scenarios = [
  { id:"recession", name:"Recession", sub:"Economic downturn, commodities fall",
    epsGrowth:[-8,-5,2,4,5], termPE:16, divs:[0.90,0.85,0.85,0.88,0.90],
    note:"U.S. enters recession. Commodity prices drop 20-30%. Construction slows. Chemical volumes fall. Gold holds up as safe haven but mining stocks sell off with the broader materials sector." },
  { id:"stag", name:"Stagnation", sub:"Flat economy, muddle through",
    epsGrowth:[2,3,4,4,5], termPE:18, divs:[0.93,0.95,0.98,1.00,1.02],
    note:"No recession but no growth catalyst either. China remains weak. U.S. construction slowly absorbs infrastructure spending. Commodity prices range-bound. Boring but not terrible." },
  { id:"base", name:"Base Case", sub:"Moderate growth, commodities hold",
    epsGrowth:[6,7,7,8,8], termPE:20, divs:[0.95,1.00,1.05,1.10,1.15],
    note:"U.S. avoids recession. Infrastructure spending ramps. Gold stays above $4,500, copper demand grows on electrification. Chemical recovery continues. The consensus path." },
  { id:"reflation", name:"Reflation", sub:"Infrastructure boom, commodity cycle",
    epsGrowth:[10,12,10,9,8], termPE:22, divs:[1.00,1.10,1.20,1.30,1.40],
    note:"Global reflation trade. Massive infrastructure spending in U.S. and emerging markets. Commodity supercycle continues. Gold to $6,000+, copper above $5.50/lb. Construction materials companies post record backlogs." },
  { id:"super", name:"Commodity Supercycle", sub:"Everything rallies",
    epsGrowth:[15,14,12,10,10], termPE:24, divs:[1.05,1.20,1.35,1.50,1.65],
    note:"Perfect storm of demand. AI data center buildout requires massive copper and steel. Gold at $8,000+. Global infrastructure modernization accelerates. China restimulates. Every sub-sector fires simultaneously." },
];

function compute(s) {
  const baseEPS = CP / 22;
  let eps = baseEPS;
  const yd = [];
  let cumDiv = 0;
  for (let i = 0; i < 5; i++) {
    eps = eps * (1 + s.epsGrowth[i] / 100);
    cumDiv += s.divs[i];
    yd.push({ yr: 2025 + i, epsG: s.epsGrowth[i], eps: eps.toFixed(2), div: s.divs[i], cumDiv: cumDiv.toFixed(2) });
  }
  const termPrice = eps * s.termPE;
  const totDiv = s.divs.reduce((a, b) => a + b, 0);
  const total = termPrice + totDiv;
  const totRet = (total / CP - 1) * 100;
  const ann = (Math.pow(total / CP, 0.2) - 1) * 100;
  return { yd, termPrice, totDiv, totRet, ann, termEPS: eps.toFixed(2) };
}

export default function Scenarios() {
  const [sel, setSel] = useState("base");
  const all = {};
  scenarios.forEach(s => { all[s.id] = compute(s); });
  const act = scenarios.find(s => s.id === sel);
  const ad = all[sel];

  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", fontFamily: font }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 4, color: "#AAA", textTransform: "uppercase", marginBottom: 8 }}>Five-Year Total Return Analysis</p>
          <h1 style={{ fontSize: 32, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>XLB ETF</h1>
          <p style={{ fontSize: 13, color: "#999" }}>Entry at ~$49 &middot; Cyclical earnings + commodity exposure + dividends</p>
        </div>

        <div style={{ overflowX: "auto", marginBottom: 40 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #333" }}>
                {["Scenario", "Terminal P/E", "Price 2029", "Dividends", "Total Return", "Annualized"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: h === "Scenario" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => {
                const d = all[s.id];
                const active = s.id === sel;
                return (
                  <tr key={s.id} onClick={() => setSel(s.id)} style={{ cursor: "pointer", borderBottom: "1px solid #E5E5E0", background: active ? "#F5F5F0" : undefined, borderLeft: active ? "3px solid #111" : "3px solid transparent" }}>
                    <td style={{ padding: "10px 10px" }}>
                      <span style={{ fontWeight: 600, color: "#111" }}>{s.name}</span>
                      <div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{s.sub}</div>
                    </td>
                    <td style={{ textAlign: "right", padding: "10px", color: "#555" }}>{s.termPE}x</td>
                    <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.termPrice > CP ? "#111" : "#C00" }}>${d.termPrice.toFixed(0)}</td>
                    <td style={{ textAlign: "right", padding: "10px", color: "#888" }}>${d.totDiv.toFixed(2)}</td>
                    <td style={{ textAlign: "right", padding: "10px", fontWeight: 700, color: d.totRet > 0 ? "#111" : "#C00" }}>{d.totRet > 0 ? "+" : ""}{d.totRet.toFixed(0)}%</td>
                    <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.ann > 0 ? "#555" : "#C00" }}>{d.ann > 0 ? "+" : ""}{d.ann.toFixed(1)}%/yr</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", gap: 0, marginBottom: 24, borderBottom: "1px solid #E5E5E0" }}>
          {scenarios.map(s => (
            <button key={s.id} onClick={() => setSel(s.id)} style={{ background: "none", border: "none", borderBottom: sel === s.id ? "2px solid #111" : "2px solid transparent", padding: "8px 14px", fontSize: 12, fontWeight: sel === s.id ? 600 : 400, color: sel === s.id ? "#111" : "#999", cursor: "pointer" }}>{s.name}</button>
          ))}
        </div>

        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 22, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>{act.name}: {act.sub}</h2>
          <p style={{ fontSize: 13, color: "#999", margin: "0 0 24px 0" }}>{act.note}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
            {[
              { label: "Entry Price", val: `$${CP}`, sub: "March 2026" },
              { label: "Exit Price (2029)", val: `$${ad.termPrice.toFixed(0)}`, sub: `${ad.termPrice > CP ? "+" : ""}${((ad.termPrice / CP - 1) * 100).toFixed(0)}% appreciation` },
              { label: "Dividends Collected", val: `$${ad.totDiv.toFixed(2)}/sh`, sub: `${(ad.totDiv / CP * 100).toFixed(1)}% cumulative yield` },
              { label: "5-Year Total Return", val: `${ad.totRet > 0 ? "+" : ""}${ad.totRet.toFixed(0)}%`, sub: `${ad.ann.toFixed(1)}% annualized` },
            ].map((c, i) => (
              <div key={i} style={{ background: "#FFF", border: "1px solid #E5E5E0", padding: "16px 14px" }}>
                <p style={{ fontSize: 10, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", margin: "0 0 8px 0" }}>{c.label}</p>
                <p style={{ fontSize: 24, fontWeight: 600, color: "#111", margin: "0 0 4px 0" }}>{c.val}</p>
                <p style={{ fontSize: 11, color: "#999", margin: 0 }}>{c.sub}</p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 8px 0" }}>Year-by-Year Detail</p>
          <div style={{ overflowX: "auto", marginBottom: 28 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ borderBottom: "2px solid #333" }}>
                {["Year", "EPS Growth", "Portfolio EPS", "Div/Share", "Cumul. Div"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: h === "Year" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600 }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {ad.yd.map((yr) => (
                  <tr key={yr.yr} style={{ borderBottom: "1px solid #E5E5E0" }}>
                    <td style={{ padding: "7px 10px", fontWeight: 600, color: "#333" }}>{yr.yr}</td>
                    <td style={{ textAlign: "right", padding: "7px 10px", color: yr.epsG < 0 ? "#C00" : "#555" }}>{yr.epsG > 0 ? "+" : ""}{yr.epsG}%</td>
                    <td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#111" }}>${yr.eps}</td>
                    <td style={{ textAlign: "right", padding: "7px 10px", color: "#888" }}>${yr.div.toFixed(2)}</td>
                    <td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#555" }}>${yr.cumDiv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>$10,000 Invested Today</p>
          {(() => {
            const shares = 10000 / CP;
            const divInc = shares * ad.totDiv;
            const exitVal = shares * ad.termPrice;
            const total = exitVal + divInc;
            const profit = total - 10000;
            return (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
                {[
                  { label: "Invested", val: "$10,000", sub: `${shares.toFixed(0)} shares` },
                  { label: "Stock Value (2029)", val: `$${Math.round(exitVal).toLocaleString()}`, sub: `@ $${ad.termPrice.toFixed(0)}/share` },
                  { label: "Dividends Collected", val: `$${Math.round(divInc).toLocaleString()}`, sub: "Cash over 5 years" },
                  { label: "Total Value", val: `$${Math.round(total).toLocaleString()}`, sub: `${profit > 0 ? "+" : ""}$${Math.round(profit).toLocaleString()} profit` },
                ].map((c, i) => (
                  <div key={i} style={{ background: i === 3 ? "#F5F5F0" : "#FFF", border: "1px solid #E5E5E0", padding: "16px 14px" }}>
                    <p style={{ fontSize: 10, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", margin: "0 0 8px 0" }}>{c.label}</p>
                    <p style={{ fontSize: 22, fontWeight: 600, color: i === 3 ? (profit > 0 ? "#111" : "#C00") : "#111", margin: "0 0 4px 0" }}>{c.val}</p>
                    <p style={{ fontSize: 11, color: "#999", margin: 0 }}>{c.sub}</p>
                  </div>
                ))}
              </div>
            );
          })()}

          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>All Scenarios ($10k invested)</p>
          {scenarios.map(s => {
            const d = all[s.id];
            const shares = 10000 / CP;
            const total = shares * d.termPrice + shares * d.totDiv;
            const maxT = (() => { const e = all["super"]; return 10000 / CP * e.termPrice + 10000 / CP * e.totDiv; })();
            const w = Math.max(8, total / maxT * 100);
            return (
              <div key={s.id} style={{ marginBottom: 10, cursor: "pointer" }} onClick={() => setSel(s.id)}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: s.id === sel ? "#111" : "#888", width: 130 }}>{s.name}</span>
                  <span style={{ fontSize: 11, color: "#BBB", width: 60 }}>{s.termPE}x P/E</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ height: 24, width: `${w}%`, background: s.id === sel ? "#111" : "#CCC", borderRadius: 2, display: "flex", alignItems: "center", paddingLeft: 8, transition: "all 0.2s", minWidth: 70 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#FFF" }}>${Math.round(total).toLocaleString()}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: d.totRet > 0 ? "#555" : "#C00" }}>{d.totRet > 0 ? "+" : ""}{d.totRet.toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ borderTop: "2px solid #111", borderBottom: "2px solid #111", padding: "16px 0", marginTop: 32, marginBottom: 24 }}>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8, margin: 0 }}>
            XLB is a cyclical value bet, not a growth compounder. Your downside in a recession is meaningful (-15% to -20%), but the current relative discount to the S&P 500 provides a cushion that hasn't existed since 2020. The dividend yield of ~1.9% pays you to wait. If commodities stay elevated and infrastructure spending follows through, the reflation case delivers 10-13% annualized. The key question: are you willing to accept cyclical volatility for a cheaper entry point than growth sectors?
          </p>
        </div>

        <p style={{ fontSize: 11, color: "#CCC", fontStyle: "italic" }}>For informational and educational purposes only. Not investment advice.</p>
      </div>
    </div>
  );
}
