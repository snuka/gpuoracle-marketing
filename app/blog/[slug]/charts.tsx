import type { SVGProps } from "react";
import styles from "./page.module.css";

const illusProps: SVGProps<SVGSVGElement> = {
  className: styles.illus,
  xmlns: "http://www.w3.org/2000/svg",
};

export function HeroChart() {
  return (
    <svg
      {...illusProps}
      viewBox="0 0 900 440"
      preserveAspectRatio="xMidYMid meet"
    >
      <text className="t-hd" x="0" y="16">
        INDUSTRIAL ELECTRICITY · 2019–2026 · PRICE PER kWh · USD · WEIGHTED BY
        DATACENTER LOAD
      </text>
      <line className="stroke" x1="60" y1="60" x2="60" y2="360" />
      <line className="stroke" x1="60" y1="360" x2="870" y2="360" />
      <text className="t-label" x="0" y="64">$0.20</text>
      <text className="t-label" x="0" y="124">$0.15</text>
      <text className="t-label" x="0" y="184">$0.10</text>
      <text className="t-label" x="0" y="244">$0.05</text>
      <text className="t-label" x="0" y="364">$0.00</text>
      {[124, 184, 244, 304].map((y) => (
        <line key={y} className="stroke-2 dash" x1="60" y1={y} x2="870" y2={y} />
      ))}
      <text className="t-label" x="60" y="380">2019</text>
      {[
        [175, "2020"],
        [290, "2021"],
        [405, "2022"],
        [520, "2023"],
        [635, "2024"],
        [750, "2025"],
      ].map(([x, label]) => (
        <text
          key={label}
          className="t-label"
          x={x}
          y="380"
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
      <text className="t-label" x="865" y="380" textAnchor="end">2026</text>

      <path
        className="amber-fill-dim"
        d="M 60,260 L 175,254 L 290,240 L 405,176 L 520,150 L 635,124 L 750,108 L 865,96 L 865,148 L 750,160 L 635,180 L 520,216 L 405,248 L 290,268 L 175,286 L 60,288 Z"
      />
      <path
        className="amber-2"
        d="M 60,276 L 175,270 L 290,256 L 405,194 L 520,172 L 635,148 L 750,132 L 865,122"
      />
      {[
        [60, 276],
        [175, 270],
        [290, 256],
        [405, 194],
        [520, 172],
        [635, 148],
        [750, 132],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="3" className="amber-fill" />
      ))}
      <circle cx="865" cy="122" r="4" className="amber-fill" />
      <line className="amber dash" x1="865" y1="122" x2="865" y2="68" />
      <text
        className="t-num"
        x="862"
        y="62"
        textAnchor="end"
        style={{ fill: "var(--amber)", fontSize: 13 }}
      >
        $0.141
      </text>
      <text className="t-label" x="862" y="80" textAnchor="end">
        APR 2026 · P50
      </text>

      <line className="stroke-2" x1="430" y1="184" x2="470" y2="140" />
      <rect x="470" y="126" width="130" height="30" className="plate" />
      <text className="t-label" x="478" y="140" style={{ fill: "var(--amber)" }}>
        ENERGY CRISIS
      </text>
      <text className="t-num" x="478" y="152" style={{ fontSize: 10 }}>
        +62% Y/Y · H2 2022
      </text>

      <path className="amber dash" d="M 865,122 L 890,116" />

      <g transform="translate(60,418)">
        <line className="amber-2" x1="0" y1="0" x2="22" y2="0" />
        <text className="t-label" x="28" y="3">WEIGHTED MEDIAN (P50)</text>
        <rect className="amber-fill-dim" x="220" y="-5" width="22" height="10" />
        <text className="t-label" x="248" y="3">P25–P75 BAND</text>
        <circle cx="380" cy="0" r="3" className="amber-fill" />
        <text className="t-label" x="390" y="3">ANNUAL OBSERVATION</text>
        <text className="t-label" x="700" y="3">
          N = 41 GRIDS · 18 COUNTRIES
        </text>
      </g>
    </svg>
  );
}

export function WaterfallChart() {
  return (
    <svg {...illusProps} viewBox="0 0 760 280">
      <text className="t-hd" x="0" y="14">
        WATERFALL · 1 kWh AT THE METER → $/GPU-HR AT THE INVOICE · EUR/USD
        PARITY
      </text>
      <text className="t-label" x="0" y="60">€0.30</text>
      <text className="t-label" x="0" y="110">€0.20</text>
      <text className="t-label" x="0" y="160">€0.10</text>
      <text className="t-label" x="0" y="230">€0.00</text>
      {[60, 110, 160].map((y) => (
        <line key={y} className="stroke-2 dash" x1="40" y1={y} x2="740" y2={y} />
      ))}
      <line className="stroke" x1="40" y1="230" x2="740" y2="230" />

      {/* 5 waterfall columns */}
      {[
        { x: 60, growthY: null, growthH: null, barY: 180, val: "€0.10", l1: "WHOLESALE", l2: "kWh" },
        { x: 140, growthY: 155, growthH: 25, barY: 180, val: "€0.15", l1: "+ GRID", l2: "+ TAX" },
        { x: 220, growthY: 130, growthH: 50, barY: 180, val: "€0.21", l1: "× PUE 1.40", l2: "COOLING" },
        { x: 300, growthY: 118, growthH: 62, barY: 180, val: "€0.23", l1: "+ UPS", l2: "+ LOSS 12%" },
        { x: 380, growthY: 95, growthH: 85, barY: 180, val: "€0.30", l1: "+ COLO", l2: "MARGIN" },
      ].map((c) => (
        <g key={c.x}>
          {c.growthY != null && c.growthH != null ? (
            <rect
              className="amber-fill-dim"
              x={c.x}
              y={c.growthY}
              width="60"
              height={c.growthH}
            />
          ) : null}
          <rect
            className="amber-fill"
            x={c.x}
            y={c.barY}
            width="60"
            height={50}
          />
          <text
            className="t-num"
            x={c.x + 30}
            y={(c.growthY ?? c.barY) - 6}
            textAnchor="middle"
          >
            {c.val}
          </text>
          <text className="t-label" x={c.x + 30} y="246" textAnchor="middle">
            {c.l1}
          </text>
          <text className="t-label" x={c.x + 30} y="258" textAnchor="middle">
            {c.l2}
          </text>
        </g>
      ))}

      <path
        className="amber dash"
        d="M 120,180 L 140,155 L 200,155 L 220,130 L 280,130 L 300,118 L 360,118 L 380,95 L 440,95"
      />
      <line
        className="stroke"
        x1="470"
        y1="40"
        x2="470"
        y2="260"
        strokeDasharray="4 3"
      />
      <text className="t-hd" x="490" y="60">× 0.7 kW / GPU · 1 hr</text>

      <rect className="plate-2" x="560" y="80" width="130" height="150" />
      <rect className="ink-fill-dim" x="560" y="80" width="130" height="42" />
      <text
        className="t-label"
        x="625"
        y="105"
        textAnchor="middle"
        style={{ fill: "var(--ink)", fontSize: 9 }}
      >
        SILICON · 37%
      </text>
      <rect className="amber-fill" x="560" y="122" width="130" height="48" />
      <text
        className="t-label"
        x="625"
        y="150"
        textAnchor="middle"
        style={{ fill: "#FFF8EC", fontSize: 9 }}
      >
        POWER · 32%
      </text>
      <rect
        className="amber-fill-dim"
        x="560"
        y="170"
        width="130"
        height="18"
      />
      <text
        className="t-label"
        x="625"
        y="182"
        textAnchor="middle"
        style={{ fill: "var(--ink)", fontSize: 8 }}
      >
        COOL · 9%
      </text>
      <rect
        className="ink-fill"
        x="560"
        y="188"
        width="130"
        height="16"
        opacity="0.55"
      />
      <text
        className="t-label"
        x="625"
        y="199"
        textAnchor="middle"
        style={{ fill: "#FFF8EC", fontSize: 8 }}
      >
        NET · 8%
      </text>
      <rect className="plate" x="560" y="204" width="130" height="26" />
      <text
        className="t-label"
        x="625"
        y="220"
        textAnchor="middle"
        style={{ fontSize: 9 }}
      >
        OPS + MARGIN · 14%
      </text>

      <text className="t-hd" x="625" y="74" textAnchor="middle">
        €2.61 / GPU-HR
      </text>
      <text className="t-label" x="625" y="246" textAnchor="middle">
        8×H100 · FRA · 2026-Q1
      </text>
    </svg>
  );
}

export function RegionalBarsChart() {
  const rows: Array<[string, number, string]> = [
    ["REYKJAVÍK · IS", 84, "$0.042"],
    ["MONTRÉAL · CA", 108, "$0.054"],
    ["STOCKHOLM · SE", 136, "$0.068"],
    ["DALLAS · TX", 166, "$0.083"],
    ["SINGAPORE · SG", 256, "$0.128"],
    ["FRANKFURT · DE", 316, "$0.158"],
    ["DUBLIN · IE", 358, "$0.179"],
    ["TOKYO · JP", 404, "$0.202"],
    ["LONDON · UK", 458, "$0.229"],
  ];
  return (
    <svg {...illusProps} viewBox="0 0 760 300">
      <text className="t-hd" x="0" y="14">
        INDUSTRIAL ELECTRICITY · $/kWh · APR 2026 · SELECTED GRIDS
      </text>
      <line className="stroke" x1="180" y1="38" x2="180" y2="276" />
      {[280, 380, 480, 580, 680].map((x) => (
        <line
          key={x}
          className="stroke-2 dash"
          x1={x}
          y1="38"
          x2={x}
          y2="276"
        />
      ))}
      {[
        ["$0.00", 180],
        ["$0.05", 280],
        ["$0.10", 380],
        ["$0.15", 480],
        ["$0.20", 580],
        ["$0.25", 680],
      ].map(([label, x]) => (
        <text
          key={label}
          className="t-label"
          x={x}
          y="292"
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
      <line className="amber dash" x1="460" y1="38" x2="460" y2="276" />
      <text className="t-label" x="464" y="44" style={{ fill: "var(--amber)" }}>
        P50 · $0.141
      </text>
      {rows.map(([label, width, value], i) => {
        const y = 50 + i * 22;
        const valX = 180 + width + 8;
        return (
          <g key={label}>
            <rect className="amber-fill" x="180" y={y} width={width} height="16" />
            <text
              className="t-num"
              x={valX}
              y={y + 12}
              style={{ fontSize: 10 }}
            >
              {value}
            </text>
            <text
              className="t-label"
              x="170"
              y={y + 12}
              textAnchor="end"
            >
              {label}
            </text>
          </g>
        );
      })}
      <rect
        className="plate"
        x="180"
        y="252"
        width="460"
        height="18"
        strokeDasharray="3 2"
      />
      <text className="t-label" x="186" y="264" style={{ fontSize: 9 }}>
        RANGE: 5.5× · REYKJAVÍK → LONDON
      </text>
    </svg>
  );
}

export function RelatedSpreadChart() {
  return (
    <svg {...illusProps} viewBox="0 0 320 160">
      <text className="t-hd" x="0" y="14">FIG · $/kWh SPREAD · 2026</text>
      <rect className="amber-fill" x="0" y="36" width="38" height="8" />
      <text className="t-label" x="42" y="42">REYKJAVÍK</text>
      <rect className="amber-fill" x="0" y="52" width="78" height="8" />
      <text className="t-label" x="82" y="58">STOCKHOLM</text>
      <rect className="amber-fill" x="0" y="68" width="122" height="8" />
      <text className="t-label" x="126" y="74">FRANKFURT</text>
      <rect className="amber-fill" x="0" y="84" width="168" height="8" />
      <text className="t-label" x="172" y="90">TOKYO</text>
      <rect className="amber-fill" x="0" y="100" width="208" height="8" />
      <text className="t-label" x="212" y="106">LONDON</text>
      <line className="amber dash" x1="128" y1="28" x2="128" y2="116" />
      <text className="t-label" x="131" y="32" style={{ fill: "var(--amber)" }}>
        P50
      </text>
      <text className="t-label" x="0" y="140">41 GRIDS · 18 COUNTRIES</text>
    </svg>
  );
}

export function RelatedPueChart() {
  return (
    <svg {...illusProps} viewBox="0 0 320 160">
      <text className="t-hd" x="0" y="14">FIG · PUE 1.15 vs 1.55</text>
      <rect className="plate-2" x="0" y="28" width="40" height="40" />
      <text className="t-label" x="4" y="42">IN · 100</text>
      <path
        className="amber-fill"
        d="M 40,28 L 140,28 L 220,34 L 220,52 L 140,48 L 40,58 Z"
      />
      <text className="t-label" x="140" y="46" style={{ fill: "#FFF8EC" }}>
        COMPUTE 87%
      </text>
      <path
        className="ink-fill-dim"
        d="M 40,58 L 140,56 L 220,52 L 220,60 L 140,64 L 40,68 Z"
      />
      <text className="t-label" x="0" y="22">PUE 1.15</text>
      <line className="stroke-2" x1="0" y1="82" x2="320" y2="82" />
      <rect className="plate-2" x="0" y="92" width="40" height="40" />
      <text className="t-label" x="4" y="106">IN · 100</text>
      <path
        className="amber-fill"
        d="M 40,92 L 140,94 L 200,100 L 200,112 L 140,108 L 40,110 Z"
      />
      <text className="t-label" x="130" y="106" style={{ fill: "#FFF8EC" }}>
        COMP 66%
      </text>
      <path
        className="ink-fill-dim"
        d="M 40,110 L 140,108 L 200,112 L 200,130 L 140,128 L 40,132 Z"
      />
      <text className="t-label" x="130" y="126">COOL 34%</text>
      <text className="t-label" x="0" y="86">PUE 1.55</text>
      <text className="t-label" x="0" y="152">34% DELTA IN HOURLY PRICE</text>
    </svg>
  );
}

export function RelatedTwhChart() {
  return (
    <svg {...illusProps} viewBox="0 0 320 160">
      <text className="t-hd" x="0" y="14">FIG · DATACENTER TWh · PROJECTION</text>
      <line className="stroke" x1="14" y1="30" x2="14" y2="130" />
      <line className="stroke" x1="14" y1="130" x2="310" y2="130" />
      <line className="stroke-2 dash" x1="14" y1="70" x2="310" y2="70" />
      <line className="stroke-2 dash" x1="14" y1="100" x2="310" y2="100" />
      <path
        className="amber-fill-dim"
        d="M 14,122 L 60,118 L 106,110 L 152,96 L 198,74 L 244,52 L 290,34 L 290,130 L 14,130 Z"
      />
      <path
        className="amber-2"
        d="M 14,122 L 60,118 L 106,110 L 152,96 L 198,74 L 244,52 L 290,34"
      />
      <circle cx="290" cy="34" r="3" className="amber-fill" />
      <text className="t-label" x="18" y="144">2020</text>
      <text className="t-label" x="288" y="144" textAnchor="end">2030</text>
      <text
        className="t-num"
        x="288"
        y="28"
        textAnchor="end"
        style={{ fill: "var(--amber)" }}
      >
        945 TWh
      </text>
    </svg>
  );
}
