import type { PlatformId } from "@/content/portfolio";
import type { ComponentType, ReactNode } from "react";

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 40 40" className="tech-glyph" aria-hidden="true">
      {children}
    </svg>
  );
}

const web = () => (
  <Glyph>
    <circle className="fl" cx="20" cy="20" r="13" />
    <circle cx="20" cy="20" r="13" />
    <ellipse cx="20" cy="20" rx="6" ry="13" />
    <path d="M7 20h26M10 12h20M10 28h20" />
  </Glyph>
);

const sistemas = () => (
  <Glyph>
    <rect className="fl" x="11" y="11" width="18" height="18" rx="2" />
    <rect x="11" y="11" width="18" height="18" rx="2" />
    <rect x="16" y="16" width="8" height="8" />
    <path d="M16 6v5M24 6v5M16 29v5M24 29v5M6 16h5M6 24h5M29 16h5M29 24h5" />
  </Glyph>
);

const graficos = () => (
  <Glyph>
    <path className="fl" d="M20 5l14 7-14 7-14-7z" />
    <path d="M20 5l14 7v16l-14 7-14-7V12zM6 12l14 7 14-7M20 19v16" />
  </Glyph>
);

const backend = () => (
  <Glyph>
    <rect className="fl" x="7" y="6" width="26" height="9" rx="2" />
    <rect x="7" y="6" width="26" height="9" rx="2" />
    <rect x="7" y="16" width="26" height="9" rx="2" />
    <rect x="7" y="26" width="26" height="9" rx="2" />
    <path d="M12 10.5h.1M12 20.5h.1M12 30.5h.1M20 10.5h8M20 20.5h8M20 30.5h8" />
  </Glyph>
);

const mobile = () => (
  <Glyph>
    <rect className="fl" x="12" y="5" width="16" height="30" rx="3" />
    <rect x="12" y="5" width="16" height="30" rx="3" />
    <path d="M17 31h6M5 14c2-3 2-7 0-10M35 14c-2-3-2-7 0-10" />
  </Glyph>
);

const devops = () => (
  <Glyph>
    <path className="fl" d="M8 20c0-6 8-6 12 0s12 6 12 0-8-6-12 0-12 6-12 0z" />
    <path d="M8 20c0-6 8-6 12 0s12 6 12 0-8-6-12 0-12 6-12 0z" />
  </Glyph>
);

const nuvem = () => (
  <Glyph>
    <path className="fl" d="M12 29a6 6 0 0 1 0-12 8 8 0 0 1 15-2 6.5 6.5 0 0 1 1 14z" />
    <path d="M12 29a6 6 0 0 1 0-12 8 8 0 0 1 15-2 6.5 6.5 0 0 1 1 14z" />
  </Glyph>
);

const ferramentas = () => (
  <Glyph>
    <path className="fl" d="M26 8a7 7 0 0 0-8 9L8 27a3 3 0 0 0 5 5l10-10a7 7 0 0 0 9-8l-4 4-4-1-1-4z" />
    <path d="M26 8a7 7 0 0 0-8 9L8 27a3 3 0 0 0 5 5l10-10a7 7 0 0 0 9-8l-4 4-4-1-1-4z" />
  </Glyph>
);

const explorando = () => (
  <Glyph>
    <circle className="fl" cx="20" cy="20" r="13" />
    <circle cx="20" cy="20" r="13" />
    <path d="M26 14l-4 8-8 4 4-8z" />
  </Glyph>
);

export const platformGlyphs = {
  web,
  sistemas,
  graficos,
  backend,
  mobile,
  devops,
  nuvem,
  ferramentas,
  explorando,
} satisfies Record<PlatformId, ComponentType>;
