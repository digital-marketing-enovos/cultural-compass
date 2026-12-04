"use client";

import { useEffect, useState } from "react";
import type { Item } from "@/lib/items";
import type { Mode } from "@/lib/scoring";
import { DEFAULT_LANG, isLang, matchLang, t, type Lang } from "@/lib/i18n";
import { C, DISPLAY_TRACKING, DISPLAY_WEIGHT, FD } from "@/lib/theme";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Questionnaire } from "./Questionnaire";

const LANG_KEY = "cc:lang";

/**
 * Holds the participant's language for the whole flow — header, questionnaire
 * and personal result — so switching redraws everything at once with no
 * reload and no answer lost.
 *
 * Chosen on first paint, in order: `?lang=` in the URL, so a facilitator can
 * hand out a link already set; then a previous choice; then the browser's own
 * languages; then English. The choice is remembered per browser, not per
 * session, because it is a property of the reader rather than the workshop.
 */
export function ParticipantFlow({
  code,
  closed,
  items,
  mode,
}: {
  code: string;
  closed: boolean;
  items: Item[];
  mode: Mode;
}) {
  // Starts at the default so the server and the first client paint agree;
  // the stored or requested language lands immediately after.
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromUrl)) {
      setLang(fromUrl);
      return;
    }
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANG_KEY);
    } catch {
      // Private mode with no storage: fall through to the browser's languages.
    }
    if (isLang(stored)) {
      setLang(stored);
      return;
    }
    for (const tag of navigator.languages ?? [navigator.language]) {
      const hit = matchLang(tag);
      if (hit) {
        setLang(hit);
        return;
      }
    }
  }, []);

  function choose(next: Lang) {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Not being able to remember it is not a reason to refuse the switch.
    }
  }

  const d = t(lang);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, padding: "28px 16px" }} lang={lang}>
      <div style={{ maxWidth: "660px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "18px" }}>
          <LanguageSwitcher lang={lang} onChange={choose} />
        </div>

        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <p
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: C.t3,
              margin: "0 0 10px",
            }}
          >
            Cultural Compass · Enovos
          </p>
          <h1
            style={{
              fontFamily: FD,
              fontSize: "38px",
              fontWeight: DISPLAY_WEIGHT,
              letterSpacing: DISPLAY_TRACKING,
              color: C.text,
              margin: "0 0 8px",
              lineHeight: 1.05,
            }}
          >
            Cultural Compass
          </h1>
          <p style={{ fontSize: "14px", color: C.t2, margin: 0, lineHeight: 1.6 }}>
            {mode === "both" ? d.subtitle.both : d.subtitle.target}
          </p>
        </div>

        <Questionnaire code={code} closed={closed} items={items} mode={mode} lang={lang} />
      </div>
    </div>
  );
}
