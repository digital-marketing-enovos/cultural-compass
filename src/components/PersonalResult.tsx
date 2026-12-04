"use client";

import { MAX_VECTOR, WORLDS } from "@/lib/items";
import { DEFAULT_LANG, fmt, t, type Lang } from "@/lib/i18n";
import { getZone, type Point } from "@/lib/scoring";
import { C, DISPLAY_TRACKING, DISPLAY_WEIGHT, FD, FM } from "@/lib/theme";
import { AxisBar } from "./AxisBar";
import { Compass } from "./Compass";

/**
 * Ported from the reference prototype. In a tomorrow-only session `today` is
 * null: there is then one mark, no arrow, and no change vector to describe.
 */
export function PersonalResult({
  today,
  target,
  lang = DEFAULT_LANG,
}: {
  today: Point | null;
  target: Point;
  lang?: Lang;
}) {
  const d = t(lang);
  const zone = getZone(target.x, target.y);
  const w = zone ? WORLDS[zone] : null;
  const dw = zone ? d.worlds[zone] : null;
  const dx = today ? target.x - today.x : 0;
  const dy = today ? target.y - today.y : 0;
  const mag = Math.hypot(dx, dy);

  const dirs: string[] = [];
  if (Math.abs(dx) >= 0.25) dirs.push(dx > 0 ? d.towards.individualism : d.towards.collectivism);
  if (Math.abs(dy) >= 0.25) dirs.push(dy > 0 ? d.towards.fragmentation : d.towards.integration);

  const card = {
    background: C.surface,
    borderRadius: "12px",
    border: `1px solid ${C.border}`,
    marginBottom: "14px",
  } as const;

  return (
    <div>
      <div style={{ ...card, padding: "24px 24px 20px" }}>
        <h2 style={{ fontFamily: FD, fontSize: "22px", fontWeight: DISPLAY_WEIGHT, letterSpacing: DISPLAY_TRACKING, color: C.text, margin: "0 0 20px" }}>
          {d.myCompass}
        </h2>
        <Compass
          size={300}
          dots={[
            ...(today ? [{ x: today.x, y: today.y, kind: "today" as const, bold: true }] : []),
            { x: target.x, y: target.y, kind: "target", bold: true },
          ]}
          vectors={today ? [{ x1: today.x, y1: today.y, x2: target.x, y2: target.y, bold: true }] : []}
          legend={today ? "both" : "tomorrow"}
          lang={lang}
        />
        <div style={{ marginTop: "22px", padding: "0 4px" }}>
          <AxisBar
            label={d.axisI}
            today={today?.x ?? null}
            target={target.x}
            lLabel={d.collectivism}
            rLabel={d.individualism}
            lang={lang}
          />
          <AxisBar
            label={d.axisII}
            today={today?.y ?? null}
            target={target.y}
            lLabel={d.integration}
            rLabel={d.fragmentation}
            lang={lang}
          />
        </div>
      </div>

      {today && (
        <div style={{ ...card, padding: "20px 24px" }}>
          <div
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: C.t3,
              marginBottom: "10px",
            }}
          >
            {d.changeVector}
          </div>
          {mag < 0.3 ? (
            <p style={{ fontSize: "14px", color: C.t2, lineHeight: 1.7, margin: 0 }}>{d.noChange}</p>
          ) : (
            <p style={{ fontSize: "14px", color: C.t2, lineHeight: 1.7, margin: 0 }}>
              {d.shift(dirs.join(` ${d.and} `), fmt(lang, mag), fmt(lang, MAX_VECTOR))}
            </p>
          )}
          <div
            style={{
              marginTop: "16px",
              paddingTop: "14px",
              borderTop: `1px solid ${C.border}`,
              fontSize: "12px",
              color: C.t3,
              fontFamily: FM,
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <span>
              {d.today} · X {fmt(lang, today.x)} · Y {fmt(lang, today.y)}
            </span>
            <span>
              {d.target} · X {fmt(lang, target.x)} · Y {fmt(lang, target.y)}
            </span>
          </div>
        </div>
      )}

      {w && (
        <div
          style={{
            background: w.color + "0F",
            borderRadius: "12px",
            border: `1px solid ${w.color}2A`,
            padding: "22px 24px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: w.color,
              marginBottom: "10px",
            }}
          >
            {d.callingFor}
          </div>
          <div style={{ fontFamily: FD, fontSize: "25px", fontWeight: DISPLAY_WEIGHT, letterSpacing: DISPLAY_TRACKING, color: C.text, marginBottom: "2px" }}>
            <span style={{ marginRight: "8px" }}>{w.emoji}</span>
            {dw!.name} — {w.sub}
          </div>
          <div style={{ fontFamily: FD, fontSize: "15px", fontStyle: "italic", fontWeight: 400, color: C.t2, marginBottom: "10px" }}>
            {dw!.tagline}
          </div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: w.color,
              marginBottom: "12px",
              textTransform: "uppercase",
            }}
          >
            {dw!.axes}
          </div>
          <p style={{ fontSize: "14px", color: C.t2, lineHeight: 1.7, margin: 0 }}>{dw!.desc}</p>
        </div>
      )}
    </div>
  );
}
