import { ITEMS, type Item, type ZoneKey } from "./items";
import { ITEM_TRANSLATIONS } from "./translations";

export const LANGS = ["en", "fr", "de"] as const;
export type Lang = (typeof LANGS)[number];

/** What the switcher prints. Each language names itself, never the others. */
export const LANG_LABEL: Record<Lang, string> = { en: "EN", fr: "FR", de: "DE" };
export const LANG_NAME: Record<Lang, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
};

export const DEFAULT_LANG: Lang = "en";

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANGS as readonly string[]).includes(v);
}

/** "fr-BE", "de-DE" and the like all resolve to the language we have. */
export function matchLang(tag: string | null | undefined): Lang | null {
  const head = tag?.toLowerCase().split("-")[0];
  return isLang(head) ? head : null;
}

type World = { name: string; tagline: string; axes: string; desc: string };

export type Dict = {
  subtitle: { both: string; target: string };
  instructions: { both: string; target: string };
  /** The four points of the scale, left to right. Same order as SCALE. */
  scale: [string, string, string, string];
  today: string;
  target: string;
  positions: (done: number, total: number) => string;
  left: (n: number) => string;
  submit: string;
  sending: string;
  sendError: string;
  closed: string;
  myCompass: string;
  axisI: string;
  axisII: string;
  collectivism: string;
  individualism: string;
  integration: string;
  fragmentation: string;
  changeVector: string;
  noChange: string;
  shift: (dirs: string, mag: string, max: string) => string;
  towards: {
    individualism: string;
    collectivism: string;
    fragmentation: string;
    integration: string;
  };
  and: string;
  callingFor: string;
  compass: {
    top: string;
    bottom: string;
    left: string;
    right: string;
    quadrants: Record<ZoneKey, { name: string; sub: string }>;
  };
  worlds: Record<ZoneKey, World>;
};

const EN: Dict = {
  subtitle: { both: "12 trade-offs · today and tomorrow", target: "12 trade-offs · tomorrow" },
  instructions: {
    both: "Twelve trade-offs. Both options are defensible — there is no right answer, only a priority. Position yourself twice on each one: where your team stands today, and what would help the team work best tomorrow.",
    target:
      "Twelve trade-offs. Both options are defensible — there is no right answer, only a priority. Position yourself on each one: what would help the team work best tomorrow.",
  },
  scale: ["◀ Strongly", "◀ Somewhat", "Somewhat ▶", "Strongly ▶"],
  today: "Today",
  target: "Tomorrow",
  positions: (done, total) => `${done} / ${total} positions`,
  left: (n) => `${n} position${n > 1 ? "s" : ""} left`,
  submit: "See my compass →",
  sending: "Sending…",
  sendError: "Could not send your answers. Check your connection and try again.",
  closed: "This session is closed. Speak to the facilitator.",
  myCompass: "My compass",
  axisI: "Axis I — Collectivism / Individualism",
  axisII: "Axis II — Integration / Fragmentation",
  collectivism: "Collectivism",
  individualism: "Individualism",
  integration: "Integration",
  fragmentation: "Fragmentation",
  changeVector: "My change vector",
  noChange:
    "For you, how the team should work tomorrow sits very close to how it works today. Worth testing against the rest of the team: is that a conviction, or a blind spot?",
  shift: (dirs, mag, max) =>
    `You are calling for a shift ${dirs}, with a magnitude of ${mag} on a scale from 0 to ${max}.`,
  towards: {
    individualism: "towards individualism",
    collectivism: "towards collectivism",
    fragmentation: "towards fragmentation and agility",
    integration: "towards integration and scale",
  },
  and: "and",
  callingFor: "The culture I am calling for",
  compass: {
    top: "FRAGMENTATION · AGILITY",
    bottom: "INTEGRATION · SCALE",
    left: "COLLECTIVISM",
    right: "INDIVIDUALISM",
    quadrants: {
      water: { name: "💧 WATER", sub: "Humans First" },
      fire: { name: "🔥 FIRE", sub: "Innovation" },
      earth: { name: "🌍 EARTH", sub: "Companies Care" },
      air: { name: "💨 AIR", sub: "Corporate" },
    },
  },
  worlds: {
    water: {
      name: "Water",
      tagline: "The world that nurtures and connects",
      axes: "Collectivism · Fragmentation",
      desc: "A culture built on collective meaning, solidarity and agile structures. The team as a community first, an organisation second.",
    },
    fire: {
      name: "Fire",
      tagline: "The world that burns the rules",
      axes: "Individualism · Fragmentation",
      desc: "A culture of individual autonomy in a lightly constrained environment. Expertise, initiative and fast experimentation drive it.",
    },
    earth: {
      name: "Earth",
      tagline: "The world that anchors and protects",
      axes: "Collectivism · Integration",
      desc: "A culture combining collective responsibility with institutional solidity. A trusted team with lasting, dependable impact.",
    },
    air: {
      name: "Air",
      tagline: "The world that is invisible yet everywhere",
      axes: "Individualism · Integration",
      desc: "A culture of individual performance inside a strong, structured organisation. Excellence and institutional strength drive it.",
    },
  },
};

const FR: Dict = {
  subtitle: { both: "12 arbitrages · aujourd'hui et demain", target: "12 arbitrages · demain" },
  instructions: {
    both: "Douze arbitrages. Les deux options se défendent — il n'y a pas de bonne réponse, seulement une priorité. Positionnez-vous deux fois sur chacun : où en est votre équipe aujourd'hui, et ce qui l'aiderait à mieux travailler demain.",
    target:
      "Douze arbitrages. Les deux options se défendent — il n'y a pas de bonne réponse, seulement une priorité. Positionnez-vous sur chacun : ce qui aiderait l'équipe à mieux travailler demain.",
  },
  scale: ["◀ Tout à fait", "◀ Plutôt", "Plutôt ▶", "Tout à fait ▶"],
  today: "Aujourd'hui",
  target: "Demain",
  positions: (done, total) => `${done} / ${total} positions`,
  left: (n) => `${n} position${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  submit: "Voir ma boussole →",
  sending: "Envoi…",
  sendError: "Impossible d'envoyer vos réponses. Vérifiez votre connexion et réessayez.",
  closed: "Cette session est fermée. Adressez-vous à l'animateur.",
  myCompass: "Ma boussole",
  axisI: "Axe I — Collectivisme / Individualisme",
  axisII: "Axe II — Intégration / Fragmentation",
  collectivism: "Collectivisme",
  individualism: "Individualisme",
  integration: "Intégration",
  fragmentation: "Fragmentation",
  changeVector: "Mon vecteur de changement",
  noChange:
    "Pour vous, la façon dont l'équipe devrait travailler demain est très proche de celle d'aujourd'hui. À confronter au reste de l'équipe : est-ce une conviction, ou un angle mort ?",
  shift: (dirs, mag, max) =>
    `Vous appelez un déplacement ${dirs}, d'une amplitude de ${mag} sur une échelle de 0 à ${max}.`,
  towards: {
    individualism: "vers l'individualisme",
    collectivism: "vers le collectivisme",
    fragmentation: "vers la fragmentation et l'agilité",
    integration: "vers l'intégration et l'échelle",
  },
  and: "et",
  callingFor: "La culture que j'appelle",
  compass: {
    top: "FRAGMENTATION · AGILITÉ",
    bottom: "INTÉGRATION · ÉCHELLE",
    left: "COLLECTIVISME",
    right: "INDIVIDUALISME",
    quadrants: {
      water: { name: "💧 EAU", sub: "L'humain d'abord" },
      fire: { name: "🔥 FEU", sub: "Innovation" },
      earth: { name: "🌍 TERRE", sub: "Soin collectif" },
      air: { name: "💨 AIR", sub: "Institution" },
    },
  },
  worlds: {
    water: {
      name: "Eau",
      tagline: "Le monde qui nourrit et relie",
      axes: "Collectivisme · Fragmentation",
      desc: "Une culture fondée sur le sens collectif, la solidarité et des structures agiles. L'équipe comme communauté d'abord, comme organisation ensuite.",
    },
    fire: {
      name: "Feu",
      tagline: "Le monde qui brûle les règles",
      axes: "Individualisme · Fragmentation",
      desc: "Une culture d'autonomie individuelle dans un cadre peu contraignant. L'expertise, l'initiative et l'expérimentation rapide la portent.",
    },
    earth: {
      name: "Terre",
      tagline: "Le monde qui ancre et protège",
      axes: "Collectivisme · Intégration",
      desc: "Une culture qui associe responsabilité collective et solidité institutionnelle. Une équipe de confiance, à l'impact durable et fiable.",
    },
    air: {
      name: "Air",
      tagline: "Le monde invisible et pourtant partout",
      axes: "Individualisme · Intégration",
      desc: "Une culture de la performance individuelle dans une organisation forte et structurée. L'excellence et la solidité institutionnelle la portent.",
    },
  },
};

const DE: Dict = {
  subtitle: { both: "12 Abwägungen · heute und morgen", target: "12 Abwägungen · morgen" },
  instructions: {
    both: "Zwölf Abwägungen. Beide Optionen sind vertretbar — es gibt keine richtige Antwort, nur eine Priorität. Positionieren Sie sich zweimal bei jeder: wo Ihr Team heute steht, und was ihm morgen zu besserer Arbeit verhelfen würde.",
    target:
      "Zwölf Abwägungen. Beide Optionen sind vertretbar — es gibt keine richtige Antwort, nur eine Priorität. Positionieren Sie sich bei jeder: was dem Team morgen zu besserer Arbeit verhelfen würde.",
  },
  scale: ["◀ Stark", "◀ Eher", "Eher ▶", "Stark ▶"],
  today: "Heute",
  target: "Morgen",
  positions: (done, total) => `${done} / ${total} Positionen`,
  left: (n) => `noch ${n} Position${n > 1 ? "en" : ""}`,
  submit: "Meinen Kompass ansehen →",
  sending: "Senden…",
  sendError:
    "Ihre Antworten konnten nicht gesendet werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
  closed: "Diese Sitzung ist geschlossen. Wenden Sie sich an die Moderation.",
  myCompass: "Mein Kompass",
  axisI: "Achse I — Kollektivismus / Individualismus",
  axisII: "Achse II — Integration / Fragmentierung",
  collectivism: "Kollektivismus",
  individualism: "Individualismus",
  integration: "Integration",
  fragmentation: "Fragmentierung",
  changeVector: "Mein Veränderungsvektor",
  noChange:
    "Für Sie liegt die Arbeitsweise von morgen sehr nah an der von heute. Das lohnt den Abgleich mit dem Team: Überzeugung oder blinder Fleck?",
  shift: (dirs, mag, max) =>
    `Sie fordern eine Verschiebung ${dirs}, mit einer Stärke von ${mag} auf einer Skala von 0 bis ${max}.`,
  towards: {
    individualism: "hin zum Individualismus",
    collectivism: "hin zum Kollektivismus",
    fragmentation: "hin zu Fragmentierung und Agilität",
    integration: "hin zu Integration und Skalierung",
  },
  and: "und",
  callingFor: "Die Kultur, für die ich plädiere",
  compass: {
    top: "FRAGMENTIERUNG · AGILITÄT",
    bottom: "INTEGRATION · SKALIERUNG",
    left: "KOLLEKTIVISMUS",
    right: "INDIVIDUALISMUS",
    quadrants: {
      water: { name: "💧 WASSER", sub: "Mensch zuerst" },
      fire: { name: "🔥 FEUER", sub: "Innovation" },
      earth: { name: "🌍 ERDE", sub: "Fürsorge" },
      air: { name: "💨 LUFT", sub: "Institution" },
    },
  },
  worlds: {
    water: {
      name: "Wasser",
      tagline: "Die Welt, die nährt und verbindet",
      axes: "Kollektivismus · Fragmentierung",
      desc: "Eine Kultur aus kollektivem Sinn, Solidarität und beweglichen Strukturen. Das Team zuerst als Gemeinschaft, dann als Organisation.",
    },
    fire: {
      name: "Feuer",
      tagline: "Die Welt, die Regeln verbrennt",
      axes: "Individualismus · Fragmentierung",
      desc: "Eine Kultur individueller Autonomie in einem wenig einschränkenden Rahmen. Expertise, Eigeninitiative und schnelles Experimentieren treiben sie an.",
    },
    earth: {
      name: "Erde",
      tagline: "Die Welt, die verankert und schützt",
      axes: "Kollektivismus · Integration",
      desc: "Eine Kultur, die kollektive Verantwortung mit institutioneller Stabilität verbindet. Ein verlässliches Team mit dauerhafter Wirkung.",
    },
    air: {
      name: "Luft",
      tagline: "Die Welt, die unsichtbar ist und doch überall",
      axes: "Individualismus · Integration",
      desc: "Eine Kultur individueller Leistung in einer starken, strukturierten Organisation. Exzellenz und institutionelle Stärke treiben sie an.",
    },
  },
};

const DICT: Record<Lang, Dict> = { en: EN, fr: FR, de: DE };

export function t(lang: Lang): Dict {
  return DICT[lang] ?? EN;
}

/**
 * A coordinate as the reader writes it: 5.66 in English, 5,66 in French and
 * German. The stored value never changes — only how it is printed.
 */
export function fmt(lang: Lang, value: number, digits = 2): string {
  return new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/**
 * Swap the wording of a server-resolved item list into `lang`.
 *
 * `id`, `axis` and `flip` come through untouched: they are what the score is
 * made of, so the same tap scores the same whatever language it was read in.
 * English passes straight through, admin edits included — the translations are
 * only consulted for the other two.
 */
export function localiseItems(items: Item[], lang: Lang): Item[] {
  if (lang === "en") return items;
  const table = ITEM_TRANSLATIONS[lang];
  return items.map((item) => {
    const text = table[item.id];
    return text ? { ...item, ...text } : item;
  });
}

/** Every item has wording in every language — asserted by the tests. */
export function missingTranslations(lang: "fr" | "de"): number[] {
  const table = ITEM_TRANSLATIONS[lang];
  return ITEMS.filter((i) => {
    const t = table[i.id];
    return !t || !t.theme || !t.stem || !t.low || !t.high;
  }).map((i) => i.id);
}
