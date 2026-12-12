import { Halftone } from "@/components/stage/halftone";
import type { PlatformId } from "@/content/portfolio";
import type { ReactNode } from "react";

const ink = "var(--ink)";
const sheet = "var(--sheet)";
const accent = "var(--accent)";
const hatch = "url(#ht-tech)";

function Stage({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 520" className="poster" aria-hidden="true">
      <defs>
        <Halftone id="ht-tech" />
      </defs>
      <ellipse cx="200" cy="486" rx="148" ry="21" fill={hatch} opacity="0.4" />
      {children}
    </svg>
  );
}

function WebArt() {
  return (
    <Stage>
      <g transform="rotate(-7 200 290)">
        <rect x="84" y="150" width="272" height="250" rx="14" fill={accent} />
        <rect x="84" y="150" width="272" height="250" rx="14" fill={hatch} opacity="0.26" />
        <rect x="56" y="120" width="272" height="250" rx="14" fill={ink} />
        <circle cx="82" cy="146" r="7" fill={sheet} />
        <circle cx="106" cy="146" r="7" fill={sheet} />
        <circle cx="130" cy="146" r="7" fill={sheet} />
        <rect x="70" y="170" width="244" height="186" rx="6" fill={sheet} stroke={ink} strokeWidth="3" />
        <path d="M128 232l-34 28 34 28M258 232l34 28-34 28M214 218l-30 84" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 188h70M92 200h40" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        <path d="M262 318l8 52 14-16 20 30 12-8-20-30 22-4z" fill={ink} stroke={sheet} strokeWidth="4" strokeLinejoin="round" />
      </g>
    </Stage>
  );
}

function SistemasArt() {
  const pins = [0, 1, 2, 3, 4, 5];
  return (
    <Stage>
      <g transform="rotate(-7 200 290)">
        <rect x="118" y="156" width="236" height="236" rx="18" fill={accent} />
        <rect x="118" y="156" width="236" height="236" rx="18" fill={hatch} opacity="0.26" />
        {pins.map((i) => (
          <g key={i} fill={ink}>
            <rect x={112 + i * 34} y="104" width="14" height="30" />
            <rect x={112 + i * 34} y="362" width="14" height="30" />
            <rect x="66" y={150 + i * 34} width="30" height="14" />
            <rect x="326" y={150 + i * 34} width="30" height="14" />
          </g>
        ))}
        <rect x="92" y="130" width="236" height="236" rx="18" fill={ink} />
        <rect x="132" y="170" width="156" height="156" rx="8" fill={sheet} stroke={ink} strokeWidth="3" />
        <rect x="164" y="202" width="92" height="92" rx="4" fill={accent} />
        <rect x="164" y="202" width="92" height="92" rx="4" fill={hatch} opacity="0.3" />
        <path d="M142 186h10M142 198h24M268 310h10M254 298h24" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M192 234v28M224 234v28M192 248h32" stroke={sheet} strokeWidth="7" strokeLinecap="round" />
      </g>
    </Stage>
  );
}

function GraficosArt() {
  return (
    <Stage>
      <g transform="rotate(-6 200 290)">
        <path d="M200 112L336 180V344L200 412L64 344V180Z" fill={accent} transform="translate(22 20)" />
        <path d="M200 112L336 180L200 248L64 180Z" fill={sheet} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
        <path d="M64 180L200 248V412L64 344Z" fill={ink} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
        <path d="M336 180L200 248V412L336 344Z" fill={accent} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
        <path d="M336 180L200 248V412L336 344Z" fill={hatch} opacity="0.3" />
        <path d="M132 146l136 68M268 146l-136 68" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M200 112V248" stroke={ink} strokeWidth="2.2" strokeDasharray="6 7" />
        <circle cx="200" cy="248" r="8" fill={sheet} stroke={ink} strokeWidth="3" />
      </g>
    </Stage>
  );
}

function BackendArt() {
  return (
    <Stage>
      <g transform="rotate(-7 200 290)">
        <rect x="94" y="140" width="250" height="256" rx="14" fill={accent} />
        <rect x="94" y="140" width="250" height="256" rx="14" fill={hatch} opacity="0.26" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="66" y={118 + i * 86} width="250" height="72" rx="10" fill={ink} />
            <rect x="84" y={134 + i * 86} width="150" height="40" rx="4" fill={sheet} />
            <path d={`M100 ${142 + i * 86}v24M120 ${142 + i * 86}v24M140 ${142 + i * 86}v24M160 ${142 + i * 86}v24M180 ${142 + i * 86}v24`} stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="262" cy={154 + i * 86} r="7" fill={i === 0 ? accent : sheet} stroke={sheet} strokeWidth="2" />
            <circle cx="288" cy={154 + i * 86} r="7" fill={sheet} />
          </g>
        ))}
        <path d="M316 360c44 0 48 36 4 52" fill="none" stroke={ink} strokeWidth="9" strokeLinecap="round" />
      </g>
    </Stage>
  );
}

function MobileArt() {
  return (
    <Stage>
      <g transform="rotate(-6 200 290)">
        <g transform="rotate(14 270 250)">
          <rect x="196" y="190" width="150" height="112" rx="10" fill={accent} />
          <rect x="196" y="190" width="150" height="112" rx="10" fill={hatch} opacity="0.28" />
          <rect x="226" y="218" width="50" height="50" rx="4" fill={sheet} stroke={ink} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={206 + i * 32} y="180" width="10" height="14" fill={ink} />
          ))}
        </g>
        <rect x="112" y="108" width="156" height="296" rx="26" fill={ink} />
        <rect x="126" y="140" width="128" height="232" rx="8" fill={sheet} />
        <rect x="170" y="120" width="40" height="8" rx="4" fill={sheet} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={140 + (i % 2) * 54} y={156 + Math.floor(i / 2) * 52} width="44" height="40" rx="8" fill={i === 0 || i === 3 ? accent : ink} />
        ))}
        <path d="M290 126a24 24 0 0 1 24 24M290 100a50 50 0 0 1 50 50M290 74a76 76 0 0 1 76 76" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      </g>
    </Stage>
  );
}

function DevopsArt() {
  return (
    <Stage>
      <g transform="rotate(-6 200 290)">
        {[0, 1, 2].map((i) => {
          const fill = i === 1 ? accent : ink;
          const x = 78 + (i === 1 ? 34 : i === 2 ? 14 : 0);
          const y = 150 + i * 92;
          return (
            <g key={i}>
              <rect x={x} y={y} width="232" height="82" rx="6" fill={fill} />
              {i === 1 ? <rect x={x} y={y} width="232" height="82" rx="6" fill={hatch} opacity="0.26" /> : null}
              <path d={`M${x + 26} ${y + 10}v62M${x + 56} ${y + 10}v62M${x + 86} ${y + 10}v62M${x + 116} ${y + 10}v62M${x + 146} ${y + 10}v62M${x + 176} ${y + 10}v62M${x + 206} ${y + 10}v62`} stroke={sheet} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            </g>
          );
        })}
        <path d="M118 126c56-54 150-36 168 28" fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round" />
        <path d="M262 132l30 22-36 12z" fill={ink} />
      </g>
    </Stage>
  );
}

function NuvemArt() {
  const cloud = "M112 372a62 62 0 0 1-8-122 92 92 0 0 1 176-22 74 74 0 0 1 24 144z";
  return (
    <Stage>
      <g transform="rotate(-5 200 290)">
        <path d={cloud} fill={accent} transform="translate(24 24)" />
        <path d={cloud} fill={hatch} opacity="0.26" transform="translate(24 24)" />
        <path d={cloud} fill={ink} />
        <path d="M200 338V248M164 282l36-36 36 36" fill="none" stroke={sheet} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 420h30M160 436h40M240 420h50" stroke={ink} strokeWidth="6" strokeLinecap="round" opacity="0.5" />
      </g>
    </Stage>
  );
}

function FerramentasArt() {
  return (
    <Stage>
      <g transform="rotate(-4 200 290)">
        <g transform="rotate(-38 200 280)">
          <rect x="182" y="120" width="36" height="300" rx="10" fill={accent} />
          <rect x="182" y="120" width="36" height="300" rx="10" fill={hatch} opacity="0.3" />
          <rect x="170" y="330" width="60" height="96" rx="14" fill={ink} />
        </g>
        <g transform="rotate(34 200 280)">
          <rect x="178" y="190" width="44" height="238" rx="22" fill={ink} />
          <circle cx="200" cy="170" r="66" fill={ink} />
          <rect x="184" y="92" width="32" height="76" fill={sheet} />
          <circle cx="200" cy="404" r="9" fill={sheet} />
        </g>
      </g>
    </Stage>
  );
}

function ExplorandoArt() {
  return (
    <Stage>
      <g transform="rotate(-6 200 290)">
        <circle cx="222" cy="292" r="146" fill={accent} />
        <circle cx="222" cy="292" r="146" fill={hatch} opacity="0.26" />
        <circle cx="200" cy="270" r="146" fill={sheet} stroke={ink} strokeWidth="14" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const long = i % 3 === 0;
          const r1 = long ? 108 : 120;
          return (
            <path key={i} d={`M${(200 + Math.sin(a) * r1).toFixed(1)} ${(270 - Math.cos(a) * r1).toFixed(1)}L${(200 + Math.sin(a) * 132).toFixed(1)} ${(270 - Math.cos(a) * 132).toFixed(1)}`} stroke={ink} strokeWidth={long ? 7 : 3.5} strokeLinecap="round" />
          );
        })}
        <g transform="rotate(32 200 270)">
          <path d="M200 150L228 270H172z" fill={ink} />
          <path d="M172 270H228L200 390z" fill={accent} />
          <path d="M172 270H228L200 390z" fill={hatch} opacity="0.3" />
        </g>
        <circle cx="200" cy="270" r="11" fill={sheet} stroke={ink} strokeWidth="4" />
      </g>
    </Stage>
  );
}

const art = {
  web: WebArt,
  sistemas: SistemasArt,
  graficos: GraficosArt,
  backend: BackendArt,
  mobile: MobileArt,
  devops: DevopsArt,
  nuvem: NuvemArt,
  ferramentas: FerramentasArt,
  explorando: ExplorandoArt,
} satisfies Record<PlatformId, () => ReactNode>;

export function PlatformArt({ id }: { id: PlatformId }) {
  const Shape = art[id];
  return (
    <div className="poster-slot">
      <Shape />
    </div>
  );
}
