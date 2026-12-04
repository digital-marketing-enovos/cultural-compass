"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { type Item, type Kind, type Raw } from "@/lib/items";
import type { Answers, Mode, Point } from "@/lib/scoring";
import { DEFAULT_LANG, localiseItems, t, type Lang } from "@/lib/i18n";
import { C, FB } from "@/lib/theme";
import { ItemCard } from "./ItemCard";
import { PersonalResult } from "./PersonalResult";

// No label: the questionnaire is anonymous, and several items only tell the
// truth if nothing can be traced back to a person.
type Draft = { today: Record<number, Raw>; target: Record<number, Raw> };
type Submitted = { id: string; today: Point | null; target: Point };

const draftKey = (code: string) => `cc:draft:${code}`;
const doneKey = (code: string) => `cc:response:${code}`;

function readStore<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeStore(key: string, value: unknown) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode with no storage quota: the questionnaire still works,
    // it just will not survive a refresh.
  }
}

export function Questionnaire({
  code,
  closed,
  items,
  mode,
  lang = DEFAULT_LANG,
}: {
  code: string;
  closed: boolean;
  /** The twelve items in English, in display order, wording resolved server-side. */
  items: Item[];
  /** `target`: tomorrow only — one row per card, twelve positions instead of 24. */
  mode: Mode;
  lang?: Lang;
}) {
  const both = mode === "both";
  const d = t(lang);
  // Only the wording changes: ids, axes and flips come from the server, so the
  // same tap scores the same in all three languages.
  const shown = useMemo(() => localiseItems(items, lang), [items, lang]);
  // `null` while sessionStorage is being read — avoids a flash of empty form.
  const [draft, setDraft] = useState<Draft | null>(null);
  const [submitted, setSubmitted] = useState<Submitted | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSubmitted(readStore<Submitted>(doneKey(code)));
    setDraft(readStore<Draft>(draftKey(code)) ?? { today: {}, target: {} });
  }, [code]);

  const update = useCallback(
    (fn: (d: Draft) => Draft) => {
      setDraft((prev) => {
        if (!prev) return prev;
        const next = fn(prev);
        writeStore(draftKey(code), next);
        return next;
      });
    },
    [code],
  );

  const onAnswer = useCallback(
    (id: number, kind: Kind, v: Raw) => update((d) => ({ ...d, [kind]: { ...d[kind], [id]: v } })),
    [update],
  );

  const total = items.length * (both ? 2 : 1);
  const done = draft
    ? Object.keys(draft.target).length + (both ? Object.keys(draft.today).length : 0)
    : 0;
  const pct = (done / total) * 100;
  const complete = done === total;

  const firstUnanswered = useMemo(() => {
    if (!draft) return null;
    const idx = items.findIndex(
      (i) => draft.target[i.id] === undefined || (both && draft.today[i.id] === undefined),
    );
    return idx < 0 ? null : items[idx].id;
  }, [draft, items, both]);

  async function submit() {
    if (!draft || !complete || sending) return;
    setSending(true);
    setError(null);

    const answers: Answers = {};
    for (const item of items) {
      answers[String(item.id)] = both
        ? { today: draft.today[item.id], target: draft.target[item.id] }
        : { target: draft.target[item.id] };
    }

    try {
      const res = await fetch(`/api/s/${encodeURIComponent(code)}/responses`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        id?: string;
        today?: Point | null;
        target?: Point;
        error?: string;
      };
      if (!res.ok || !body.id || !body.target || (both && !body.today)) {
        setError(body.error ?? d.sendError);
        return;
      }
      const saved: Submitted = { id: body.id, today: body.today ?? null, target: body.target };
      writeStore(doneKey(code), saved);
      setSubmitted(saved);
      window.scrollTo({ top: 0 });
    } catch {
      setError(d.sendError);
    } finally {
      setSending(false);
    }
  }

  if (submitted)
    return <PersonalResult today={submitted.today} target={submitted.target} lang={lang} />;
  if (!draft) return null;

  if (closed) {
    return (
      <div
        style={{
          background: C.surface,
          borderRadius: "10px",
          border: `1px solid ${C.border}`,
          padding: "22px 24px",
        }}
      >
        <p style={{ fontSize: "14px", color: C.t2, lineHeight: 1.7, margin: 0 }}>
          {d.closed}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          position: "sticky",
          top: 0,
          background: C.bg,
          paddingTop: "6px",
          paddingBottom: "14px",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", color: C.t2 }}>
            {d.positions(done, total)}
          </span>
          <span style={{ fontSize: "12px", color: C.t2 }}>{Math.round(pct)}%</span>
        </div>
        <div style={{ height: "2px", background: C.border, borderRadius: "1px" }}>
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: C.accent,
              borderRadius: "1px",
              transition: "width .3s",
            }}
          />
        </div>
      </div>

      <div
        style={{
          background: C.surface,
          borderRadius: "10px",
          border: `1px solid ${C.border}`,
          padding: "18px 20px",
          marginBottom: "16px",
        }}
      >
        <p style={{ fontSize: "13.5px", color: C.t2, lineHeight: 1.7, margin: 0 }}>
          {both ? d.instructions.both : d.instructions.target}
        </p>
      </div>

      {shown.map((item, i) => (
        <div key={item.id} id={`item-${item.id}`}>
          <ItemCard
            item={item}
            idx={i}
            today={draft.today[item.id]}
            target={draft.target[item.id]}
            onAnswer={onAnswer}
            mode={mode}
            lang={lang}
          />
        </div>
      ))}

      {error && (
        <p
          role="alert"
          style={{
            fontSize: "13px",
            color: C.fire,
            background: C.fire + "12",
            border: `1px solid ${C.fire}33`,
            borderRadius: "8px",
            padding: "12px 14px",
            margin: "0 0 12px",
            lineHeight: 1.6,
          }}
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={() => {
          if (complete) return submit();
          if (firstUnanswered !== null) {
            document.getElementById(`item-${firstUnanswered}`)?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }}
        style={{
          width: "100%",
          minHeight: "52px",
          padding: "15px",
          borderRadius: "10px",
          border: "none",
          background: complete ? C.accent : C.border,
          color: complete ? "#fff" : C.t2,
          fontSize: "15px",
          fontWeight: 600,
          cursor: sending ? "wait" : "pointer",
          marginTop: "8px",
          marginBottom: "32px",
          fontFamily: FB,
          transition: "background .2s",
        }}
      >
        {sending ? d.sending : complete ? d.submit : d.left(total - done)}
      </button>
    </div>
  );
}
