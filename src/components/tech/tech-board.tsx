"use client";

import { FolioSpread } from "@/components/stage/folio-spread";
import { PlatformArt } from "@/components/tech/platform-art";
import { platformGlyphs } from "@/components/tech/platform-glyphs";
import type { Platform } from "@/content/portfolio";
import type { CSSProperties } from "react";

import "./tech.css";

const tilts = ["-3deg", "2deg", "-1.5deg", "3deg", "-2.5deg", "1.5deg", "-1deg", "2.5deg"];

export function TechBoard({ platforms }: { platforms: readonly Platform[] }) {
  if (platforms.length === 0) {
    return <p className="empty">Nenhuma tecnologia por aqui ainda.</p>;
  }

  return (
    <FolioSpread
      items={platforms}
      liveId="tecnologia-em-foco"
      gridClassName="is-tech"
      renderCard={(platform, pressed) => (
        <TechCard platform={platform} pressed={pressed} />
      )}
      renderPlate={(platform) => (
        <TechPlate key={platform.id} platform={platform} />
      )}
    />
  );
}

function TechCard({ platform, pressed }: { platform: Platform; pressed: boolean }) {
  const Glyph = platformGlyphs[platform.id];

  return (
    <button
      type="button"
      className={`folio-card tech-card accent-${platform.accent}`}
      aria-pressed={pressed}
      aria-controls="tecnologia-em-foco"
    >
      <span className="folio-face">
        <Glyph />
      </span>
      <span className="folio-name">{platform.title}</span>
    </button>
  );
}

function TechPlate({ platform }: { platform: Platform }) {
  return (
    <div className={`plate-hero is-bleed folio-hero tech-hero accent-${platform.accent}`}>
      <PlatformArt id={platform.id} />
      <div className="plate-copy">
        <ul className="stickers" aria-label="Plataforma">
          <li>Plataforma</li>
          <li>{platform.items.length} tecnologias</li>
        </ul>
        <ul className="techs" aria-label={`Tecnologias de ${platform.title}`}>
          {platform.items.map((item, index) => (
            <li
              key={item}
              className="tech-sticker"
              style={{ "--r": tilts[index % tilts.length] } as CSSProperties}
            >
              <b aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="plate-foot">
          <p className="plate-lead">{platform.lead}</p>
          <h3 className="plate-name">{platform.title}</h3>
        </div>
      </div>
    </div>
  );
}
