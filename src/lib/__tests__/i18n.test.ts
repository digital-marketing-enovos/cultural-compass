import { describe, test } from "vitest";
import assert from "node:assert/strict";

import { DISPLAY_ORDER, ITEMS, type Item, type Raw } from "../items";
import { computeScores } from "../scoring";
import {
  DEFAULT_LANG,
  fmt,
  LANGS,
  isLang,
  localiseItems,
  matchLang,
  missingTranslations,
  t,
} from "../i18n";

const ordered = (): Item[] => DISPLAY_ORDER.map((id) => ITEMS.find((i) => i.id === id)!);

describe("languages", () => {
  test("three languages, English the default", () => {
    assert.deepEqual([...LANGS], ["en", "fr", "de"]);
    assert.equal(DEFAULT_LANG, "en");
  });

  test("regional tags resolve to the language we have", () => {
    assert.equal(matchLang("fr-BE"), "fr");
    assert.equal(matchLang("de-LU"), "de");
    assert.equal(matchLang("en-GB"), "en");
    assert.equal(matchLang("lb"), null);
    assert.equal(matchLang(null), null);
    assert.equal(matchLang(undefined), null);
  });

  test("isLang refuses anything else", () => {
    for (const bad of ["", "es", "EN", null, 3, {}]) assert.equal(isLang(bad), false);
  });
});

describe("item translations", () => {
  test("every item is translated in French and German", () => {
    assert.deepEqual(missingTranslations("fr"), []);
    assert.deepEqual(missingTranslations("de"), []);
  });

  test("no translated string is left in English", () => {
    for (const lang of ["fr", "de"] as const) {
      const shown = localiseItems(ordered(), lang);
      for (const item of shown) {
        const en = ITEMS.find((i) => i.id === item.id)!;
        for (const field of ["theme", "stem", "low", "high"] as const) {
          assert.notEqual(item[field], en[field], `item ${item.id} ${field} is still English in ${lang}`);
        }
      }
    }
  });

  test("both poles keep an explicit cost in every language", () => {
    // Each option names what it sacrifices — "even if…", "quitte à…", "auch wenn…".
    // Lose that on one side and everybody picks it: the item then measures
    // nothing, and nothing on screen looks broken.
    // "même s" covers both "même si" and the elided "même s'il".
    const marker = {
      en: /even if|but nobody/i,
      fr: /même s|quitte à|mais personne/i,
      de: /auch wenn|aber niemand/i,
    };
    for (const lang of LANGS) {
      for (const item of localiseItems(ordered(), lang)) {
        assert.match(item.low, marker[lang], `item ${item.id} low pole has no cost in ${lang}`);
        assert.match(item.high, marker[lang], `item ${item.id} high pole has no cost in ${lang}`);
      }
    }
  });
});

describe("language never touches the score", () => {
  test("ids, axes, flips and order are identical in all three languages", () => {
    const shape = (items: Item[]) => items.map((i) => [i.id, i.axis, i.flip]);
    const reference = shape(ordered());
    for (const lang of LANGS) {
      assert.deepEqual(shape(localiseItems(ordered(), lang)), reference, `shape differs in ${lang}`);
    }
  });

  test("the same answers score identically whatever the language", () => {
    const answers: Record<number, Raw> = Object.fromEntries(
      ITEMS.map((i, n) => [i.id, ([-3, -1, 1, 3] as const)[n % 4]]),
    );
    const reference = computeScores(answers);
    for (const lang of LANGS) {
      // Scoring reads ITEMS, which localiseItems never mutates — assert that.
      localiseItems(ordered(), lang);
      assert.deepEqual(computeScores(answers), reference, `score drifted after localising to ${lang}`);
    }
    assert.notEqual(reference.x, null);
  });

  test("localising returns new objects and leaves ITEMS untouched", () => {
    const before = ITEMS.map((i) => ({ ...i }));
    const fr = localiseItems(ordered(), "fr");
    assert.notEqual(fr[0], ordered()[0]);
    assert.deepEqual(ITEMS.map((i) => ({ ...i })), before);
  });

  test("English passes through unchanged, admin edits included", () => {
    const edited = ordered().map((i) => (i.id === 1 ? { ...i, stem: "Edited in the admin" } : i));
    const out = localiseItems(edited, "en");
    assert.equal(out.find((i) => i.id === 1)!.stem, "Edited in the admin");
  });
});

describe("interface dictionary", () => {
  const KEYS = [
    "today", "target", "submit", "sending", "sendError", "closed", "myCompass",
    "axisI", "axisII", "collectivism", "individualism", "integration",
    "fragmentation", "changeVector", "noChange", "and", "callingFor",
  ] as const;

  test("every language fills every string", () => {
    for (const lang of LANGS) {
      const d = t(lang);
      for (const k of KEYS) {
        assert.equal(typeof d[k], "string", `${lang}.${k} missing`);
        assert.ok((d[k] as string).length > 0, `${lang}.${k} empty`);
      }
      assert.equal(d.scale.length, 4);
      for (const s of d.scale) assert.ok(s.length > 0);
      for (const w of ["water", "fire", "earth", "air"] as const) {
        assert.ok(d.worlds[w].desc.length > 20, `${lang}.worlds.${w} too short`);
        assert.ok(d.compass.quadrants[w].name.length > 0);
      }
    }
  });

  test("the scale keeps its direction markers in every language", () => {
    for (const lang of LANGS) {
      const [a, b, c, e] = t(lang).scale;
      assert.ok(a.startsWith("◀") && b.startsWith("◀"), `${lang}: left markers lost`);
      assert.ok(c.endsWith("▶") && e.endsWith("▶"), `${lang}: right markers lost`);
    }
  });

  test("counts and plurals read correctly", () => {
    for (const lang of LANGS) {
      const d = t(lang);
      assert.match(d.positions(7, 24), /7/);
      assert.match(d.positions(7, 24), /24/);
      assert.match(d.left(1), /1/);
      assert.match(d.left(5), /5/);
      assert.notEqual(d.left(1), d.left(5));
    }
  });

  test("an unknown language falls back to English rather than crashing", () => {
    assert.equal(t("xx" as never).today, t("en").today);
  });
});

describe("number formatting", () => {
  test("each language writes a decimal the way its readers do", () => {
    assert.equal(fmt("en", 5.657), "5.66");
    assert.equal(fmt("fr", 5.657), "5,66");
    assert.equal(fmt("de", 5.657), "5,66");
  });

  test("the value is unchanged, only its spelling", () => {
    for (const lang of LANGS) {
      const printed = fmt(lang, 1);
      assert.match(printed, /^1[.,]00$/, `${lang} printed ${printed}`);
    }
  });
});
