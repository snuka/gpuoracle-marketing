import type { SVGProps } from "react";
import styles from "./page.module.css";

const illusProps: SVGProps<SVGSVGElement> = {
  className: styles.illus,
  xmlns: "http://www.w3.org/2000/svg",
};

/* ───── FEATURED · $/kWh band, 2019–2025 ───── */
export function FeaturedChart() {
  return (
    <svg {...illusProps} viewBox="0 0 500 400">
      <text className="t-hd" x="0" y="16">
        FIG. 01 · INDUSTRIAL ELECTRICITY · 2019–2026
      </text>
      <text className="t-label" x="0" y="32">
        PRICE PER kWh · USD · WEIGHTED BY DATACENTER LOAD
      </text>

      <line className="stroke" x1="40" y1="60" x2="40" y2="320" />
      <line className="stroke" x1="40" y1="320" x2="490" y2="320" />

      <text className="t-label" x="0" y="64">$0.20</text>
      <text className="t-label" x="0" y="124">$0.15</text>
      <text className="t-label" x="0" y="184">$0.10</text>
      <text className="t-label" x="0" y="244">$0.05</text>
      <text className="t-label" x="0" y="324">$0.00</text>

      <text className="t-label" x="40" y="338">2019</text>
      <text className="t-label" x="110" y="338" textAnchor="middle">2020</text>
      <text className="t-label" x="180" y="338" textAnchor="middle">2021</text>
      <text className="t-label" x="250" y="338" textAnchor="middle">2022</text>
      <text className="t-label" x="320" y="338" textAnchor="middle">2023</text>
      <text className="t-label" x="390" y="338" textAnchor="middle">2024</text>
      <text className="t-label" x="460" y="338" textAnchor="middle">2025</text>

      <line className="stroke-2 dash" x1="40" y1="124" x2="490" y2="124" />
      <line className="stroke-2 dash" x1="40" y1="184" x2="490" y2="184" />
      <line className="stroke-2 dash" x1="40" y1="244" x2="490" y2="244" />

      <path
        className="amber-fill-dim"
        d="M 40,230 L 110,225 L 180,215 L 250,170 L 320,140 L 390,118 L 460,100 L 460,135 L 390,148 L 320,168 L 250,195 L 180,235 L 110,248 L 40,252 Z"
      />
      <path
        className="amber-2"
        d="M 40,242 L 110,237 L 180,225 L 250,183 L 320,155 L 390,133 L 460,118"
      />

      <circle cx="40" cy="242" r="2.5" className="amber-fill" />
      <circle cx="110" cy="237" r="2.5" className="amber-fill" />
      <circle cx="180" cy="225" r="2.5" className="amber-fill" />
      <circle cx="250" cy="183" r="2.5" className="amber-fill" />
      <circle cx="320" cy="155" r="2.5" className="amber-fill" />
      <circle cx="390" cy="133" r="2.5" className="amber-fill" />
      <circle cx="460" cy="118" r="3.5" className="amber-fill" />

      <line className="amber dash" x1="460" y1="118" x2="460" y2="60" />
      <text
        className="t-num"
        x="456"
        y="58"
        textAnchor="end"
        style={{ fill: "var(--amber)" }}
      >
        $0.141
      </text>
      <text className="t-label" x="456" y="71" textAnchor="end">2025 H2</text>

      <line className="stroke-2" x1="285" y1="145" x2="310" y2="125" />
      <text className="t-label" x="312" y="120">ENERGY CRISIS</text>
      <text className="t-label" x="312" y="133">+62% Y/Y</text>

      <g transform="translate(40,370)">
        <line className="amber-2" x1="0" y1="0" x2="16" y2="0" />
        <text className="t-label" x="20" y="3">WEIGHTED MEDIAN</text>
        <rect className="amber-fill-dim" x="160" y="-4" width="16" height="8" />
        <text className="t-label" x="180" y="3">P25–P75 BAND</text>
        <text className="t-label" x="320" y="3">N = 41 GRIDS · 18 COUNTRIES</text>
      </g>
    </svg>
  );
}

/* ───── CARD 01 · Inference $/1M TOK ───── */
export function InferenceCurveChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · INFERENCE $/1M TOK</text>
      <line className="stroke" x1="34" y1="40" x2="34" y2="240" />
      <line className="stroke" x1="34" y1="240" x2="390" y2="240" />
      <line className="stroke-2 dash" x1="34" y1="90" x2="390" y2="90" />
      <line className="stroke-2 dash" x1="34" y1="140" x2="390" y2="140" />
      <line className="stroke-2 dash" x1="34" y1="190" x2="390" y2="190" />
      <text className="t-label" x="0" y="44">$8</text>
      <text className="t-label" x="0" y="94">$6</text>
      <text className="t-label" x="0" y="144">$4</text>
      <text className="t-label" x="0" y="194">$2</text>
      <text className="t-label" x="0" y="244">$0</text>
      <rect className="amber-fill" x="50" y="65" width="36" height="175" />
      <rect className="amber-fill" x="102" y="85" width="36" height="155" />
      <rect className="amber-fill" x="154" y="115" width="36" height="125" />
      <rect className="amber-fill" x="206" y="148" width="36" height="92" />
      <rect className="amber-fill" x="258" y="175" width="36" height="65" />
      <rect className="amber-fill" x="310" y="195" width="36" height="45" />
      <path
        className="stroke dash"
        d="M 68,78 L 120,96 L 172,128 L 224,158 L 276,185 L 328,210"
      />
      <text className="t-label" x="68" y="258" textAnchor="middle">&apos;21</text>
      <text className="t-label" x="120" y="258" textAnchor="middle">&apos;22</text>
      <text className="t-label" x="172" y="258" textAnchor="middle">&apos;23</text>
      <text className="t-label" x="224" y="258" textAnchor="middle">&apos;24</text>
      <text className="t-label" x="276" y="258" textAnchor="middle">&apos;25</text>
      <text className="t-label" x="328" y="258" textAnchor="middle">&apos;26</text>
      <text
        className="t-label"
        x="328"
        y="56"
        textAnchor="middle"
        style={{ fill: "var(--amber)" }}
      >
        $0.85
      </text>
      <text className="t-label" x="0" y="284">−87% IN FIVE YEARS</text>
    </svg>
  );
}

/* ───── CARD 02 · TCO stack ───── */
export function TcoStackChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · TCO · 8× H100 · 36 MO</text>
      <g transform="translate(0,40)">
        <rect className="amber-fill" x="0" y="0" width="128" height="46" />
        <rect className="amber-fill-dim" x="128" y="0" width="78" height="46" />
        <rect className="ink-fill" x="206" y="0" width="64" height="46" />
        <rect className="ink-fill-dim" x="270" y="0" width="50" height="46" />
        <rect className="plate-2" x="320" y="0" width="70" height="46" />
        <line x1="128" y1="0" x2="128" y2="46" stroke="var(--page)" strokeWidth={1.5} />
        <line x1="206" y1="0" x2="206" y2="46" stroke="var(--page)" strokeWidth={1.5} />
        <line x1="270" y1="0" x2="270" y2="46" stroke="var(--page)" strokeWidth={1.5} />
        <line x1="320" y1="0" x2="320" y2="46" stroke="var(--page)" strokeWidth={1.5} />
        <text className="t-num" x="4" y="28" style={{ fill: "#FFF8EC" }}>32%</text>
        <text className="t-num" x="132" y="28" style={{ fill: "var(--amber)" }}>19%</text>
        <text className="t-num" x="210" y="28" style={{ fill: "var(--page)" }}>16%</text>
        <text className="t-num" x="274" y="28" style={{ fill: "var(--page)" }}>12%</text>
        <text className="t-num" x="324" y="28" style={{ fill: "var(--ink)" }}>17%</text>
      </g>
      {(
        [
          [108, "amber-fill", "SILICON · $1.28M", "32%"],
          [128, "amber-fill-dim", "POWER · $762K", "19%"],
          [148, "ink-fill", "COOLING + FACILITY · $640K", "16%"],
          [168, "ink-fill-dim", "NETWORK + STORAGE · $480K", "12%"],
          [188, "plate-2", "OPS + MARGIN · $680K", "17%"],
        ] as const
      ).map(([y, cls, label, pct]) => (
        <g key={y as number} transform={`translate(0,${y})`}>
          <rect className={cls as string} x="0" y="0" width="10" height="10" />
          <text className="t-label" x="16" y="9">{label}</text>
          <text className="t-num" x="390" y="9" textAnchor="end">{pct}</text>
        </g>
      ))}
      <line className="stroke-2" x1="0" y1="216" x2="390" y2="216" />
      <text className="t-label" x="0" y="234">TOTAL · 36 MONTHS</text>
      <text className="t-big" x="390" y="236" textAnchor="end">$3.99M</text>
      <text className="t-label" x="0" y="254">EFFECTIVE $/gpu·hr</text>
      <text
        className="t-num"
        x="390"
        y="254"
        textAnchor="end"
        style={{ fill: "var(--amber)", fontSize: 12 }}
      >
        $2.31
      </text>
      <text className="t-label" x="0" y="286">
        ASSUMES 85% UTILIZATION · US-WEST · PUE 1.35
      </text>
    </svg>
  );
}

/* ───── CARD 03 · $/kWh by region ───── */
export function RegionalKwhChart() {
  const rows: Array<[string, string, number, string]> = [
    ["IS-REYK", "amber-fill", 32, "$0.042"],
    ["NO-OSL", "amber-fill", 36, "$0.048"],
    ["FI-HEL", "amber-fill", 54, "$0.072"],
    ["US-WAS", "amber-fill", 62, "$0.082"],
    ["SE-STK", "amber-fill", 70, "$0.093"],
    ["US-TEX", "amber-fill-dim", 80, "$0.107"],
    ["SG-CEN", "ink-fill", 108, "$0.144"],
    ["JP-TOK", "ink-fill", 124, "$0.165"],
    ["DE-FRA", "ink-fill", 144, "$0.192"],
    ["GB-LON", "ink-fill", 172, "$0.229"],
  ];
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · $/kWh BY REGION</text>
      <g transform="translate(0,30)">
        {rows.map(([label, cls, width, value], idx) => (
          <g key={label} transform={`translate(0,${idx * 22})`}>
            <text className="t-label" x="0" y="10">{label}</text>
            <rect className={cls} x="90" y="2" width={width} height="10" />
            <text className="t-num" x={90 + width + 4} y="11">{value}</text>
          </g>
        ))}
      </g>
      <line className="amber dash" x1="155" y1="26" x2="155" y2="242" />
      <text className="t-label" x="158" y="256" style={{ fill: "var(--amber)" }}>
        WEIGHTED MEDIAN
      </text>
      <text className="t-num" x="158" y="270" style={{ fill: "var(--amber)" }}>
        $0.104
      </text>
      <line className="stroke-2" x1="90" y1="246" x2="282" y2="246" />
      <text className="t-label" x="90" y="260">$0</text>
      <text className="t-label" x="282" y="260" textAnchor="end">$0.25</text>
      <text className="t-label" x="0" y="286">
        10 OF 41 TRACKED REGIONS · APR 2026
      </text>
    </svg>
  );
}

/* ───── CARD 04 · Datacenter demand TWh ───── */
export function DatacenterDemandChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · GLOBAL DC DEMAND · TWh</text>
      <line className="stroke" x1="34" y1="40" x2="34" y2="240" />
      <line className="stroke" x1="34" y1="240" x2="390" y2="240" />
      <line className="stroke-2 dash" x1="34" y1="80" x2="390" y2="80" />
      <line className="stroke-2 dash" x1="34" y1="120" x2="390" y2="120" />
      <line className="stroke-2 dash" x1="34" y1="160" x2="390" y2="160" />
      <line className="stroke-2 dash" x1="34" y1="200" x2="390" y2="200" />
      <text className="t-label" x="0" y="44">1000</text>
      <text className="t-label" x="0" y="84">800</text>
      <text className="t-label" x="0" y="124">600</text>
      <text className="t-label" x="0" y="164">400</text>
      <text className="t-label" x="0" y="204">200</text>
      <text className="t-label" x="0" y="244">0</text>
      <path
        className="amber-2"
        d="M 34,222 L 80,218 L 126,210 L 172,200 L 218,185 L 264,160"
      />
      <path
        className="amber-2 dash"
        d="M 264,160 L 310,115 L 356,62 L 382,42"
      />
      <path
        className="amber-fill-dim"
        d="M 34,222 L 80,218 L 126,210 L 172,200 L 218,185 L 264,160 L 264,240 L 34,240 Z"
      />
      <line className="stroke-2 dash" x1="264" y1="50" x2="264" y2="240" />
      <text className="t-label" x="267" y="60">PROJECTION</text>
      {[34, 80, 126, 172, 218].map((cx, i) => (
        <circle
          key={i}
          cx={cx}
          cy={[222, 218, 210, 200, 185][i]}
          r="2.2"
          className="amber-fill"
        />
      ))}
      <circle cx="264" cy="160" r="3" className="amber-fill" />
      <circle cx="382" cy="42" r="3.5" className="amber-fill" />
      <text
        className="t-num"
        x="378"
        y="36"
        textAnchor="end"
        style={{ fill: "var(--amber)" }}
      >
        945 TWh
      </text>
      <text className="t-label" x="34" y="258">&apos;20</text>
      <text className="t-label" x="126" y="258" textAnchor="middle">&apos;22</text>
      <text className="t-label" x="218" y="258" textAnchor="middle">&apos;24</text>
      <text className="t-label" x="310" y="258" textAnchor="middle">&apos;28</text>
      <text className="t-label" x="382" y="258" textAnchor="end">&apos;30</text>
      <text className="t-label" x="0" y="286">
        CAGR 2024–2030:{" "}
        <tspan style={{ fill: "var(--amber)" }}>+22%</tspan> · IEA + BLOOMBERG NEF
      </text>
    </svg>
  );
}

/* ───── CARD 05 · Spot vs on-demand ───── */
export function SpotVsOnDemandChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">
        FIG · H100 · SPOT vs ON-DEMAND · 30 DAY
      </text>
      <line className="stroke" x1="34" y1="40" x2="34" y2="230" />
      <line className="stroke" x1="34" y1="230" x2="390" y2="230" />
      <line className="amber-2" x1="34" y1="88" x2="390" y2="88" />
      <text
        className="t-label"
        x="394"
        y="92"
        textAnchor="end"
        style={{ fill: "var(--amber)" }}
      >
        ON-DEMAND
      </text>
      <text className="t-num" x="34" y="82">$2.84 · σ 0.02</text>
      <path
        className="stroke"
        d="M 34,140 L 50,120 L 66,165 L 82,110 L 98,175 L 114,95 L 130,158 L 146,128 L 162,180 L 178,105 L 194,188 L 210,125 L 226,155 L 242,170 L 258,108 L 274,148 L 290,135 L 306,182 L 322,115 L 338,142 L 354,168 L 370,130 L 386,162"
      />
      <line className="stroke-2 dash" x1="34" y1="142" x2="390" y2="142" />
      <text className="t-label" x="394" y="146" textAnchor="end">SPOT AVG</text>
      <text className="t-num" x="34" y="158">$1.47 · σ 0.38</text>
      <text className="t-label" x="0" y="44">$3.5</text>
      <text className="t-label" x="0" y="95">$3</text>
      <text className="t-label" x="0" y="145">$2</text>
      <text className="t-label" x="0" y="195">$1</text>
      <text className="t-label" x="0" y="234">$0</text>
      <text className="t-label" x="34" y="248">D-30</text>
      <text className="t-label" x="212" y="248" textAnchor="middle">D-15</text>
      <text className="t-label" x="390" y="248" textAnchor="end">TODAY</text>
      <g transform="translate(200,265)">
        <text className="t-label" x="0" y="10">AVG SAVINGS vs ON-DEMAND:</text>
        <text
          className="t-num"
          x="180"
          y="10"
          style={{ fill: "var(--amber)", fontSize: 12 }}
        >
          −48%
        </text>
      </g>
      <text className="t-label" x="0" y="286">
        INTERRUPTIBLE · 3× PREEMPTIONS/DAY MEDIAN
      </text>
    </svg>
  );
}

/* ───── CARD 06 · Hyperscaler markup ───── */
export function HyperscalerMarkupChart() {
  const rows: Array<[string, number, string, string]> = [
    ["AWS p5.48xl", 216, "$6.98", "+347%"],
    ["AZURE ND96", 192, "$6.15", "+294%"],
    ["GCP a3-hg", 160, "$5.22", "+235%"],
    ["ORACLE", 92, "$3.41", "+143%"],
    ["COREWEAVE", 48, "$2.79", "+100%"],
    ["LAMBDA", 36, "$2.49", "+78%"],
  ];
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · LIST vs UNDERLYING · H100·hr</text>
      {rows.map(([label, markupWidth, totalPrice, pct], i) => {
        const y = 36 + i * 30;
        const labelX = 128 + markupWidth + 4;
        return (
          <g key={label} transform={`translate(0,${y})`}>
            <text className="t-label" x="0" y="10">{label}</text>
            <rect className="amber-fill" x="80" y="2" width="48" height="10" />
            <rect
              className="ink-fill-dim"
              x="128"
              y="2"
              width={markupWidth}
              height="10"
            />
            <text className="t-num" x={labelX} y="11">{totalPrice}</text>
            <text
              className="t-label"
              x={labelX}
              y="22"
              textAnchor="end"
              style={{ fill: "var(--amber)" }}
            >
              {pct}
            </text>
          </g>
        );
      })}
      <line className="amber dash" x1="128" y1="30" x2="128" y2="210" />
      <text className="t-label" x="80" y="226" style={{ fill: "var(--amber)" }}>
        BARE METAL $1.40
      </text>
      <g transform="translate(0,254)">
        <rect className="amber-fill" x="0" y="0" width="10" height="10" />
        <text className="t-label" x="16" y="9">BARE METAL COST</text>
        <rect className="ink-fill-dim" x="150" y="0" width="10" height="10" />
        <text className="t-label" x="166" y="9">MARKUP · MARGIN</text>
      </g>
      <text className="t-label" x="0" y="286">
        SAME SILICON · SAME WATTS · 5× PRICE DELTA
      </text>
    </svg>
  );
}

/* ───── CARD 07 · PUE sankey ───── */
export function PueSankeyChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · PUE 1.15 vs 1.55 · SANKEY</text>
      <rect className="plate-2" x="0" y="50" width="80" height="180" />
      <text className="t-label" x="4" y="66">INPUT</text>
      <text className="t-num" x="4" y="82">100 kWh</text>

      <path
        className="amber-fill"
        d="M 80,50 L 200,50 L 280,56 L 280,86 L 200,82 L 80,110 Z"
      />
      <text className="t-label" x="145" y="74">COMPUTE · 87%</text>
      <path
        className="ink-fill"
        d="M 80,110 L 200,108 L 280,90 L 280,106 L 200,116 L 80,120 Z"
        opacity={0.5}
      />
      <text className="t-label" x="145" y="104" style={{ fill: "var(--page-2)" }}>
        COOL · 13%
      </text>
      <text className="t-label" x="0" y="40">PUE 1.15</text>
      <text className="t-label" x="0" y="130" style={{ fill: "var(--amber)" }}>
        LIQUID · NORDIC
      </text>

      <line className="stroke-2" x1="0" y1="148" x2="400" y2="148" />

      <text className="t-label" x="0" y="162">PUE 1.55</text>
      <path
        className="amber-fill"
        d="M 80,170 L 200,170 L 280,178 L 280,208 L 200,200 L 80,200 Z"
        opacity={0.7}
      />
      <text className="t-label" x="145" y="192">COMPUTE · 65%</text>
      <path
        className="ink-fill"
        d="M 80,200 L 200,200 L 280,210 L 280,226 L 200,220 L 80,210 Z"
        opacity={0.35}
      />
      <text className="t-label" x="145" y="216">COOL + FACILITY · 35%</text>
      <text className="t-label" x="0" y="240" style={{ fill: "var(--amber)" }}>
        AIR · TROPICAL
      </text>

      <g transform="translate(0,258)">
        <text className="t-label" x="0" y="10">EFFECTIVE PRICE UPLIFT:</text>
        <text
          className="t-num"
          x="170"
          y="10"
          style={{ fill: "var(--amber)", fontSize: 12 }}
        >
          +34%
        </text>
        <text className="t-label" x="230" y="10">PER COMPUTE kWh</text>
      </g>
      <text className="t-label" x="0" y="286">
        N = 28 CO-LO FACILITIES · UPTIME INSTITUTE 2025
      </text>
    </svg>
  );
}

/* ───── CARD 08 · $/FLOP bubbles ───── */
export function FlopBubblesChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · $/PFLOP·HR · FP8 · BY SKU</text>
      <line className="stroke" x1="34" y1="40" x2="34" y2="220" />
      <line className="stroke" x1="34" y1="220" x2="390" y2="220" />
      <line className="stroke-2 dash" x1="34" y1="70" x2="390" y2="70" />
      <line className="stroke-2 dash" x1="34" y1="115" x2="390" y2="115" />
      <line className="stroke-2 dash" x1="34" y1="160" x2="390" y2="160" />
      <text className="t-label" x="0" y="44">$1.20</text>
      <text className="t-label" x="0" y="74">$0.90</text>
      <text className="t-label" x="0" y="119">$0.60</text>
      <text className="t-label" x="0" y="164">$0.30</text>
      <text className="t-label" x="0" y="224">$0</text>

      <circle cx="80" cy="78" r="22" className="amber-fill" opacity={0.85} />
      <text className="t-label" x="80" y="112" textAnchor="middle">A100</text>
      <text
        className="t-num"
        x="80"
        y="82"
        textAnchor="middle"
        style={{ fill: "var(--page-2)" }}
      >
        $1.02
      </text>

      <circle cx="170" cy="120" r="26" className="amber-fill" />
      <text className="t-label" x="170" y="156" textAnchor="middle">H100</text>
      <text
        className="t-num"
        x="170"
        y="124"
        textAnchor="middle"
        style={{ fill: "var(--page-2)" }}
      >
        $0.68
      </text>

      <circle cx="250" cy="148" r="30" className="amber-fill" />
      <text className="t-label" x="250" y="188" textAnchor="middle">H200</text>
      <text
        className="t-num"
        x="250"
        y="152"
        textAnchor="middle"
        style={{ fill: "var(--page-2)" }}
      >
        $0.51
      </text>

      <circle cx="335" cy="175" r="34" className="amber-fill" />
      <text className="t-label" x="335" y="220" textAnchor="middle">B200</text>
      <text
        className="t-num"
        x="335"
        y="179"
        textAnchor="middle"
        style={{ fill: "var(--page-2)" }}
      >
        $0.39
      </text>

      <text className="t-label" x="0" y="242">BUBBLE ∝ FP8 PFLOPS</text>
      <circle cx="140" cy="238" r="4" className="stroke" />
      <text className="t-label" x="148" y="242">2 PF</text>
      <circle cx="180" cy="238" r="8" className="stroke" />
      <text className="t-label" x="194" y="242">10 PF</text>
      <circle cx="240" cy="238" r="12" className="stroke" />
      <text className="t-label" x="258" y="242">20 PF</text>

      <text className="t-label" x="0" y="266">
        THE CURVE:{" "}
        <tspan style={{ fill: "var(--amber)" }}>EACH GEN ≈ −25%</tspan> $/FLOP
      </text>
      <text className="t-label" x="0" y="286">2020 · 2022 · 2024 · 2026</text>
    </svg>
  );
}

/* ───── CARD 09 · Carbon quadrant ───── */
export function CarbonQuadrantChart() {
  const points: Array<{
    cx: number;
    cy: number;
    r: number;
    cls: string;
    opacity?: number;
    label: string;
    labelX: number;
    labelY: number;
    labelAnchor?: "start" | "middle" | "end";
    labelColor?: string;
  }> = [
    { cx: 70, cy: 198, r: 7, cls: "amber-fill", label: "IS-REYK", labelX: 60, labelY: 188 },
    { cx: 94, cy: 205, r: 5, cls: "amber-fill", label: "NO", labelX: 100, labelY: 210 },
    { cx: 118, cy: 175, r: 6, cls: "amber-fill", label: "FI", labelX: 124, labelY: 178 },
    { cx: 150, cy: 172, r: 9, cls: "amber-fill", label: "SE-STK", labelX: 150, labelY: 160 },
    {
      cx: 100,
      cy: 82,
      r: 12,
      cls: "ink-fill",
      label: "IN-HYD",
      labelX: 100,
      labelY: 70,
      labelAnchor: "middle",
      labelColor: "var(--ink-3)",
    },
    {
      cx: 135,
      cy: 68,
      r: 8,
      cls: "ink-fill",
      label: "CN-BJ",
      labelX: 135,
      labelY: 56,
      labelAnchor: "middle",
      labelColor: "var(--ink-3)",
    },
    {
      cx: 180,
      cy: 110,
      r: 16,
      cls: "ink-fill",
      opacity: 0.65,
      label: "US-TEX",
      labelX: 180,
      labelY: 92,
      labelAnchor: "middle",
      labelColor: "var(--ink-3)",
    },
    {
      cx: 275,
      cy: 200,
      r: 7,
      cls: "amber-fill",
      opacity: 0.6,
      label: "FR-PAR",
      labelX: 280,
      labelY: 204,
    },
    {
      cx: 300,
      cy: 195,
      r: 6,
      cls: "amber-fill",
      opacity: 0.6,
      label: "CH",
      labelX: 306,
      labelY: 199,
    },
    {
      cx: 320,
      cy: 95,
      r: 9,
      cls: "ink-fill",
      opacity: 0.7,
      label: "JP-TOK",
      labelX: 320,
      labelY: 80,
      labelAnchor: "middle",
      labelColor: "var(--ink-3)",
    },
    {
      cx: 350,
      cy: 70,
      r: 7,
      cls: "ink-fill",
      opacity: 0.7,
      label: "AU-SYD",
      labelX: 350,
      labelY: 56,
      labelAnchor: "middle",
      labelColor: "var(--ink-3)",
    },
  ];
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · gCO₂ / GPU·HR · BY REGION</text>
      <line className="stroke" x1="40" y1="40" x2="40" y2="230" />
      <line className="stroke" x1="40" y1="230" x2="390" y2="230" />
      <text className="t-label" x="0" y="44">HIGH</text>
      <text className="t-label" x="0" y="138">MED</text>
      <text className="t-label" x="0" y="224">LOW</text>
      <text className="t-label" x="44" y="246">CHEAP</text>
      <text className="t-label" x="388" y="246" textAnchor="end">EXPENSIVE</text>
      <text className="t-label" x="212" y="262" textAnchor="middle">$/kWh →</text>

      <line className="stroke-2 dash" x1="40" y1="135" x2="390" y2="135" />
      <line className="stroke-2 dash" x1="212" y1="40" x2="212" y2="230" />

      {points.map((p) => (
        <g key={p.label}>
          <circle cx={p.cx} cy={p.cy} r={p.r} className={p.cls} opacity={p.opacity ?? 1} />
          <text
            className="t-label"
            x={p.labelX}
            y={p.labelY}
            textAnchor={p.labelAnchor}
            style={p.labelColor ? { fill: p.labelColor } : undefined}
          >
            {p.label}
          </text>
        </g>
      ))}

      <text className="t-label" x="46" y="226" style={{ fill: "var(--amber)" }}>
        ★ CLEAN · CHEAP
      </text>
      <text className="t-label" x="0" y="286">
        EMBEDDED CARBON · 41 REGIONS · ELECTRICITY MAPS 2025
      </text>
    </svg>
  );
}

/* ───── CARD 10 · Rack density eras ───── */
export function RackDensityChart() {
  return (
    <svg {...illusProps} viewBox="0 0 400 300">
      <text className="t-hd" x="0" y="14">FIG · RACK POWER · kW · BY ERA</text>
      <line className="stroke" x1="34" y1="40" x2="34" y2="240" />
      <line className="stroke" x1="34" y1="240" x2="390" y2="240" />
      <line className="stroke-2 dash" x1="34" y1="80" x2="390" y2="80" />
      <line className="stroke-2 dash" x1="34" y1="130" x2="390" y2="130" />
      <line className="stroke-2 dash" x1="34" y1="180" x2="390" y2="180" />
      <text className="t-label" x="0" y="44">120 kW</text>
      <text className="t-label" x="0" y="84">90</text>
      <text className="t-label" x="0" y="134">60</text>
      <text className="t-label" x="0" y="184">30</text>
      <text className="t-label" x="0" y="244">0</text>

      {/* 2015 */}
      <g transform="translate(60,200)">
        <rect className="plate-2" x="-14" y="0" width="28" height="40" />
        {[8, 16, 24, 32].map((y) => (
          <line key={y} className="stroke-2" x1="-14" y1={y} x2="14" y2={y} />
        ))}
        <text className="t-num" x="0" y="-6" textAnchor="middle">8</text>
        <text className="t-label" x="0" y="54" textAnchor="middle">&apos;15</text>
      </g>
      {/* 2019 */}
      <g transform="translate(130,170)">
        <rect className="plate-2" x="-14" y="0" width="28" height="70" />
        {[10, 22, 34, 46, 58].map((y) => (
          <line key={y} className="stroke-2" x1="-14" y1={y} x2="14" y2={y} />
        ))}
        <text className="t-num" x="0" y="-6" textAnchor="middle">14</text>
        <text className="t-label" x="0" y="84" textAnchor="middle">&apos;19</text>
      </g>
      {/* 2023 */}
      <g transform="translate(200,120)">
        <rect className="amber-fill-dim" x="-16" y="0" width="32" height="120" />
        <rect className="plate" x="-16" y="0" width="32" height="120" />
        {[18, 36, 54, 72, 90, 108].map((y) => (
          <line key={y} className="amber" x1="-16" y1={y} x2="16" y2={y} />
        ))}
        <text className="t-num" x="0" y="-6" textAnchor="middle">30</text>
        <text className="t-label" x="0" y="134" textAnchor="middle">&apos;23</text>
      </g>
      {/* 2025 */}
      <g transform="translate(275,60)">
        <rect className="amber-fill-dim" x="-18" y="0" width="36" height="180" />
        <rect className="plate" x="-18" y="0" width="36" height="180" />
        {[24, 48, 72, 96, 120, 144, 168].map((y) => (
          <line key={y} className="amber" x1="-18" y1={y} x2="18" y2={y} />
        ))}
        <text className="t-num" x="0" y="-6" textAnchor="middle">60</text>
        <text className="t-label" x="0" y="194" textAnchor="middle">&apos;25</text>
      </g>
      {/* 2027 projection */}
      <g transform="translate(355,40)">
        <rect className="amber-fill" x="-20" y="0" width="40" height="200" opacity={0.82} />
        {[28, 56, 84, 112, 140, 168].map((y) => (
          <line
            key={y}
            x1="-20"
            y1={y}
            x2="20"
            y2={y}
            stroke="var(--page)"
            strokeWidth={1}
          />
        ))}
        <text
          className="t-num"
          x="0"
          y="-6"
          textAnchor="middle"
          style={{ fill: "var(--amber)" }}
        >
          120
        </text>
        <text
          className="t-label"
          x="0"
          y="214"
          textAnchor="middle"
          style={{ fill: "var(--amber)" }}
        >
          &apos;27 est
        </text>
      </g>

      <text className="t-label" x="0" y="272">
        15× GROWTH IN 12 YEARS · LIQUID COOLING MANDATORY &gt;50 kW
      </text>
      <text className="t-label" x="0" y="286">
        SOURCE: UPTIME INST · ODCC · NVIDIA ROADMAPS
      </text>
    </svg>
  );
}
