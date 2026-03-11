const font = "'Inter', -apple-system, sans-serif";
const serif = "'Georgia', serif";
function Section({n,title,children}){return(<div style={{marginBottom:48}}><div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:16,borderBottom:"1px solid #DDD",paddingBottom:8}}><span style={{fontSize:13,color:"#AAA",fontFamily:font,fontWeight:600}}>{n}</span><h2 style={{fontSize:22,fontWeight:400,color:"#111",margin:0,fontFamily:serif}}>{title}</h2></div>{children}</div>);}
function P({children}){return <p style={{fontSize:14,lineHeight:1.8,color:"#666",margin:"0 0 14px 0",fontFamily:font,fontWeight:400}}>{children}</p>;}
function Sub({children}){return <p style={{fontSize:12,fontWeight:600,color:"#999",textTransform:"uppercase",letterSpacing:1,margin:"20px 0 8px 0",fontFamily:font}}>{children}</p>;}
function T({headers,rows}){return(<div style={{overflowX:"auto",marginBottom:24}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:font}}><thead><tr style={{borderBottom:"2px solid #333"}}>{headers.map((h,i)=><th key={i} style={{padding:"8px 10px",color:"#333",fontWeight:600,textAlign:i===0?"left":"right",fontSize:11,letterSpacing:0.5,textTransform:"uppercase"}}>{h}</th>)}</tr></thead><tbody>{rows.map((r,ri)=><tr key={ri} style={{borderBottom:"1px solid #E5E5E0",background:r.em?"#F5F5F0":undefined}}>{r.c.map((c,ci)=><td key={ci} style={{padding:"7px 10px",textAlign:ci===0?"left":"right",color:r.em?"#111":"#555",fontWeight:r.em?600:400}}>{c}</td>)}</tr>)}</tbody></table></div>);}

export default function Memo(){
  return (
    <div style={{background:"#FAFAF8",minHeight:"100vh",fontFamily:serif}}>
      <div style={{maxWidth:780,margin:"0 auto",padding:"48px 24px"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:4,color:"#AAA",textTransform:"uppercase",fontFamily:font,marginBottom:20}}>Confidential</p>
          <h1 style={{fontSize:36,fontWeight:400,color:"#111",margin:"0 0 6px 0",letterSpacing:-0.3}}>Materials Select Sector SPDR</h1>
          <p style={{fontSize:15,color:"#888",fontStyle:"italic",margin:"0 0 4px 0"}}>XLB | S&P 500 Materials Sector</p>
          <p style={{fontSize:12,color:"#BBB",fontFamily:font,margin:0}}>March 10, 2026 &middot; NYSE Arca: XLB &middot; ~$49</p>
        </div>
        <div style={{borderTop:"2px solid #111",borderBottom:"2px solid #111",padding:"16px 0",textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:3,color:"#999",textTransform:"uppercase",fontFamily:font,margin:"0 0 6px 0"}}>Verdict</p>
          <p style={{fontSize:20,fontWeight:400,color:"#111",margin:"0 0 4px 0"}}>Moderately Undervalued</p>
          <p style={{fontSize:13,color:"#888",fontFamily:font,margin:0}}>Fair Value Range: $52 - $58 &middot; Current ~$49 &middot; Gold and infrastructure tailwinds favor upside</p>
        </div>

        <Section n="" title="What This Means in Plain English">
          <P>XLB is the simplest way to bet on the materials sector of the S&P 500. It holds 29 companies that produce the physical stuff the world is built from: industrial gases (Linde), gold and copper (Newmont, Freeport-McMoRan), paint and coatings (Sherwin-Williams), agricultural chemicals (Corteva), construction materials (CRH, Vulcan, Martin Marietta), specialty chemicals (Ecolab), and steel (Nucor).</P>
          <P>The fund is inherently cyclical. When the economy is growing, construction is booming, and commodity prices are rising, materials stocks do well. When recession hits, they get punished. This is not a "set and forget" investment the way a broad index fund is. It is a sector bet that rewards you for timing the cycle correctly.</P>
          <P>Right now, the setup is interesting. The fund had a flat 2024 (essentially 0% return) while the S&P 500 returned 25%, meaning materials are trading at a significant relative discount to the broader market. But several tailwinds are now aligning: gold above $5,000 (Newmont is 8% of the fund), copper demand surging on electrification, U.S. infrastructure spending ramping up, and construction materials companies posting strong backlogs. The Iran conflict has also lifted commodity prices broadly.</P>
          <P>The risk is straightforward. If the U.S. enters a recession or China's construction sector deteriorates further, materials stocks will underperform. If commodities stay elevated and infrastructure spending flows through, this is a sector that should close the gap with the broader market.</P>
        </Section>

        <Section n="01" title="Fund Overview">
          <P>XLB tracks the Materials Select Sector Index, holding all S&P 500 companies classified as materials. It is one of the original eleven sector SPDRs launched in 1998. The fund recently completed a 4:1 stock split (January 2026), bringing the share price from ~$190 to ~$49. The fund is highly concentrated, with just 29 holdings and the top 10 representing nearly 59% of assets.</P>
          <T headers={["Metric","Value"]} rows={[
            {c:["Price (Mar 10, 2026)","~$49 (post 4:1 split)"]},
            {c:["AUM","$6.8B"]},
            {c:["Holdings","29 companies"]},
            {c:["Expense Ratio","0.09%"]},
            {c:["P/E Ratio","~22x (ex-NEM distortion)"]},
            {c:["Dividend Yield","~1.9%"]},
            {c:["52-Week Range","$36.56 - $54.14"]},
            {c:["Inception","December 1998"]},
            {c:["Avg Annual Return (Inception)","8.2%"],em:true},
          ]} />
        </Section>

        <Section n="02" title="Top Holdings & Sub-Sector Breakdown">
          <P>The portfolio is dominated by four sub-sectors: specialty/industrial chemicals (~40%), metals and mining (~15%), construction materials (~12%), and containers/packaging (~8%). The single largest holding, Linde, is an industrial gases giant that benefits from nearly every industrial and energy trend.</P>
          <T headers={["Holding","Weight","Sub-Sector","P/E"]} rows={[
            {c:["Linde plc","14.3%","Industrial Gases","30x"]},
            {c:["Newmont Corp","8.0%","Gold Mining","15x"]},
            {c:["Freeport-McMoRan","5.4%","Copper/Gold Mining","20x"]},
            {c:["Sherwin-Williams","4.8%","Paints/Coatings","32x"]},
            {c:["CRH plc","4.6%","Construction Materials","18x"]},
            {c:["Corteva","4.6%","Agricultural Chemicals","22x"]},
            {c:["Air Products","4.6%","Industrial Gases","22x"]},
            {c:["Ecolab","4.5%","Specialty Chemicals","35x"]},
            {c:["Nucor","4.1%","Steel","12x"]},
            {c:["Martin Marietta","4.0%","Aggregates/Construction","26x"]},
          ]} />
          <Sub>Sub-Sector Exposure</Sub>
          <T headers={["Sub-Sector","% of Fund","Cycle Position","Outlook"]} rows={[
            {c:["Chemicals (Specialty + Industrial Gases)","~42%","Mid-cycle","Stable, Linde benefits from energy transition"]},
            {c:["Metals & Mining (Gold, Copper, Steel)","~17%","Late-cycle bull","Gold at record highs, copper demand strong"],em:true},
            {c:["Construction Materials","~12%","Early-cycle upturn","U.S. infrastructure spending ramping"]},
            {c:["Containers & Packaging","~8%","Stable","Steady, defensive earnings"]},
            {c:["Agricultural Chemicals","~8%","Trough recovery","Farm income stabilizing after 2023-24 decline"]},
            {c:["Paints & Coatings","~5%","Housing-linked","Tied to new home construction and renovation"]},
          ]} />
        </Section>

        <Section n="03" title="Earnings & Valuation">
          <P>XLB's headline P/E of ~27-33x (depending on source) is somewhat misleading. It is inflated by high-multiple names like Ecolab (35x) and Sherwin-Williams (32x), which are premium compounder businesses, and depressed somewhat by cyclical names at trough earnings (some chemical companies). On a normalized earnings basis, the effective portfolio P/E is closer to 20-22x.</P>
          <P>Critically, XLB is one of the few S&P 500 sector ETFs that has meaningfully underperformed the index over the past two years (+0.1% in 2024, versus +25% for the S&P). This relative underperformance has created a valuation gap. The sector's P/E relative to the S&P 500 is near a 5-year low, which historically has been a reasonable entry point for a mean-reversion trade.</P>
          <Sub>Relative Valuation</Sub>
          <T headers={["Metric","XLB","S&P 500","Relative"]} rows={[
            {c:["P/E (Normalized)","~22x","~21x","1.05x"]},
            {c:["Price/Book","~3.5x","~4.8x","0.73x"]},
            {c:["Dividend Yield","1.9%","1.3%","+46%"]},
            {c:["Earnings Growth (Est)","6-8%","8-10%","-25%"]},
            {c:["1Y Relative Performance","-10%","--","Significant lag"]},
            {c:["2Y Relative Performance","-22%","--","Widest gap since 2020"],em:true},
          ]} />
          <P>The earnings growth differential is the key challenge. Materials is not a high-growth sector. The average holding grows earnings at 6-8% per year in a normal environment. What you are buying instead is cyclical exposure at a relative discount, plus a nearly 2% dividend yield, plus optionality on a commodity supercycle.</P>
        </Section>

        <Section n="04" title="Fair Value Estimation">
          <P>Using a normalized earnings model with the portfolio EPS of approximately $2.25 (implied by ~$49 price / ~22x P/E), we project five years of earnings under three cases.</P>
          <T headers={["Assumption","Conservative","Base","Optimistic"]} rows={[
            {c:["Annual EPS Growth","4%","7%","11%"]},
            {c:["2029E Portfolio EPS","$2.74","$3.16","$3.79"]},
            {c:["Terminal P/E","18x","20x","22x"]},
            {c:["Implied 2029 Price","$49","$63","$83"]},
            {c:["+ Cum. Dividends","~$5","~$6","~$7"]},
            {c:["Total 2029 Value","$54","$69","$90"]},
            {c:["5Y Total Return","+10%","+41%","+84%"],em:true},
            {c:["Annualized","1.9%","7.1%","12.9%"],em:true},
          ]} />
          <P>The base case implies a solid ~7% annualized return, driven by modest earnings growth plus a healthy dividend. The conservative case barely breaks even (essentially bond-like returns). The optimistic case, which requires a commodity supercycle and sustained gold/copper strength, delivers equity-like returns of nearly 13% annualized.</P>
          <Sub>Current Fair Value Range</Sub>
          <P>On a normalized basis, XLB's fair value sits between $52 and $58 per share, implying 6-18% upside from the current $49. The relative discount to the S&P 500 adds a margin of safety that hasn't existed for most of the past five years.</P>
        </Section>

        <Section n="05" title="Catalysts & Headwinds">
          {[
            ["Gold at Record Highs","Newmont (8% of fund) and Freeport-McMoRan (5.4%) are direct beneficiaries. Gold above $5,000/oz and copper demand from electrification are producing record cash flows for these miners. This is the single strongest near-term tailwind for XLB."],
            ["U.S. Infrastructure Spending","The IIJA and IRA are driving demand for construction materials (CRH, Vulcan, Martin Marietta), steel (Nucor), and industrial gases (Linde, Air Products). Highway, bridge, and airport construction spending is accelerating into 2026-2027."],
            ["Iran Conflict/Geopolitical Premium","The ongoing Iran conflict has lifted commodity prices broadly, including oil, metals, and agricultural inputs. This benefits nearly every XLB holding but introduces volatility."],
            ["Chemical Sector Recovery","The specialty chemicals sub-sector had a difficult 2023-2024 due to inventory destocking. Volumes are normalizing, which should support earnings recovery for names like Dow, Ecolab, and Corteva."],
            ["Recession Risk (Headwind)","Materials is one of the most cyclical sectors. A U.S. or global recession would compress earnings 15-25% across the portfolio and send the ETF meaningfully lower."],
            ["China Weakness (Headwind)","China remains the world's largest consumer of industrial metals, cement, and chemicals. Persistent property sector weakness in China caps the upside for global commodity prices."],
            ["Strong Dollar (Headwind)","Many XLB holdings have significant international revenue. A strong dollar reduces translated earnings and weighs on commodity prices denominated in USD."],
          ].map(([t,d],i) => (
            <div key={i} style={{marginBottom:16}}>
              <p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p>
              <p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p>
            </div>
          ))}
        </Section>

        <Section n="06" title="Historical Performance">
          <T headers={["Year","XLB Return","S&P 500","Outperformance"]} rows={[
            {c:["2020","+20.5%","+18.4%","+2.1%"]},
            {c:["2021","+27.5%","+28.7%","-1.2%"]},
            {c:["2022","-12.3%","-18.1%","+5.8%"],em:true},
            {c:["2023","+12.5%","+26.3%","-13.8%"]},
            {c:["2024","+0.1%","+25.0%","-24.9%"]},
            {c:["2025E","~+15%","~+20%","~-5%"]},
            {c:["Inception Avg","8.2%/yr","~10.5%/yr","-2.3%/yr"]},
          ]} />
          <P>The track record is honest. XLB has structurally underperformed the S&P 500 over long periods because the materials sector grows earnings more slowly than the technology-heavy index. The appeal is not secular outperformance but cyclical alpha: buying materials at a relative discount and selling into strength. The current relative discount is one of the widest in years, which is what makes the timing interesting.</P>
        </Section>

        <Section n="07" title="Key Risks">
          {[
            ["Cyclical Vulnerability","Materials earnings are highly sensitive to economic activity. In the 2008-09 recession, XLB fell 44%. In 2022, it dropped 12%. A recession is the single biggest risk to this position."],
            ["Commodity Price Dependency","Gold, copper, steel, and agricultural commodity prices directly impact earnings for ~30% of the fund. A sustained commodity downturn would compress margins."],
            ["Concentration Risk","29 holdings with the top 5 at 37%. Linde alone is 14%. A company-specific issue at Linde or Newmont would disproportionately hurt returns."],
            ["Low Growth Ceiling","Materials is not a growth sector. Even in the best case, portfolio earnings grow 10-12%. You will not get tech-style returns here. The opportunity is relative value and cyclical timing."],
            ["Interest Rate Sensitivity","Capital-intensive businesses with significant debt. Higher rates increase financing costs, particularly for construction materials and mining companies."],
          ].map(([t,d],i) => (
            <div key={i} style={{marginBottom:16}}>
              <p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p>
              <p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p>
            </div>
          ))}
        </Section>

        <div style={{borderTop:"1px solid #DDD",paddingTop:20,marginTop:20}}>
          <p style={{fontSize:11,color:"#BBB",lineHeight:1.7,fontFamily:font,fontStyle:"italic"}}>This memorandum is for informational and educational purposes only. It does not constitute investment advice. All projections are inherently uncertain. Consult a qualified professional before making investment decisions.</p>
        </div>
      </div>
    </div>
  );
}
