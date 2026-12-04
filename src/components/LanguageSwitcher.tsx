"use client";

import { LANGS, LANG_LABEL, LANG_NAME, type Lang } from "@/lib/i18n";
import { C, FB } from "@/lib/theme";

/**
 * Three codes, always printed the same way whatever the current language, so
 * someone who opened the questionnaire in a language they do not read can
 * still find their own.
 */
export function LanguageSwitcher({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Language"
      style={{
        display: "inline-flex",
        gap: "3px",
        padding: "3px",
        borderRadius: "9px",
        border: `1px solid ${C.border}`,
        background: C.surface,
      }}
    >
      {LANGS.map((l) => {
        const on = l === lang;
        return (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={LANG_NAME[l]}
            lang={l}
            onClick={() => onChange(l)}
            style={{
              minHeight: "36px",
              minWidth: "44px",
              padding: "0 12px",
              borderRadius: "7px",
              border: "none",
              background: on ? C.accent : "transparent",
              color: on ? "#fff" : C.t2,
              fontSize: "13px",
              fontWeight: on ? 700 : 500,
              fontFamily: FB,
              cursor: "pointer",
              transition: "all .15s",
            }}
          >
            {LANG_LABEL[l]}
          </button>
        );
      })}
    </div>
  );
}
