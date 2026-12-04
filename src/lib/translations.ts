import type { ItemText } from "./content";

/**
 * French and German wording for the twelve items.
 *
 * English is not here: it lives in `items.ts` and is the only language the
 * admin screen edits, so an English edit does not reach these.
 *
 * Only `theme`, `stem`, `low` and `high` appear — the same four fields the
 * admin can change. `id`, `axis` and `flip` decide the score and stay in code,
 * so a participant answering in German is scored identically to one answering
 * in English, and their responses sit in the same cloud.
 *
 * The one thing to preserve when touching these strings: **both options must
 * keep costing something**. Each item is a forced choice between two
 * defensible priorities, and every option carries an "even if…" clause naming
 * what it sacrifices. Soften one side in translation and everybody picks it —
 * the item then measures nothing, and nothing on screen looks broken.
 */
export const ITEM_TRANSLATIONS: Record<"fr" | "de", Record<number, ItemText>> = {
  fr: {
    1: {
      theme: "Reconnaissance",
      stem: "Quand nous présentons les résultats d'un projet hors de l'équipe, ce que nous mettons surtout en avant, c'est…",
      low: "L'équipe dans son ensemble, même si les contributions individuelles se voient moins.",
      high: "Les personnes qui ont porté le sujet, même si les autres contributions se voient moins.",
    },
    2: {
      theme: "Coup de main",
      stem: "Quelqu'un dans l'équipe est bloqué et a besoin de plusieurs heures de mon aide. J'ai besoin de ces mêmes heures pour tenir mon propre engagement. En général, je…",
      low: "Donne le temps nécessaire pour que cette personne avance, quitte à repousser ma propre livraison.",
      high: "Termine mon travail, quitte à laisser cette personne bloquée plus longtemps.",
    },
    3: {
      theme: "Polyvalence et spécialisation",
      stem: "Pour développer les compétences de l'équipe, nous privilégions…",
      low: "La polyvalence : chacun sait faire un peu de tout, l'équipe tient quand quelqu'un est absent, mais personne n'a le temps d'aller loin dans un domaine.",
      high: "La spécialisation : chacun construit une vraie expertise, même si un sujet ralentit quand la personne qui le porte est absente.",
    },
    4: {
      theme: "Responsabilité",
      stem: "Quand un projet ne donne pas les résultats attendus, ce qui se passe en général, c'est que…",
      low: "L'équipe revoit les décisions ensemble et s'accorde sur des ajustements, même si personne n'a à répondre personnellement de ce qui a dérapé.",
      high: "La personne qui a porté le sujet en assume la responsabilité devant les autres, même si c'est inconfortable.",
    },
    5: {
      theme: "Qualité",
      stem: "Avant qu'un travail ne sorte de l'équipe, nous privilégions…",
      low: "Une relecture par quelqu'un d'autre, même si cela retarde l'envoi.",
      high: "Un envoi sous la responsabilité de la personne qui l'a préparé, avec relecture à la demande, même si certains oublis passent plus facilement.",
    },
    6: {
      theme: "Tâches ingrates",
      stem: "Quand une tâche nécessaire est ingrate et que personne n'en a la charge, elle est en général…",
      low: "Prise en charge par quelqu'un qui se porte volontaire, même si ce sont souvent les mêmes.",
      high: "Attribuée après avoir regardé comment répartir la charge, même si cela retarde son démarrage.",
    },
    7: {
      theme: "Outils du Groupe",
      stem: "Quand un outil ou une pratique du Groupe répond mal à un besoin de l'équipe, notre premier réflexe est de…",
      low: "Faire remonter le besoin pour que la solution commune évolue, même s'il faut composer avec ses limites en attendant.",
      high: "Adapter notre façon de travailler pour répondre tout de suite au besoin, même si notre pratique s'écarte alors de celle des autres équipes.",
    },
    8: {
      theme: "Rythme",
      stem: "Un projet pourrait démarrer, mais la personne experte dont nous avons besoin pour éclairer les premiers choix n'est pas disponible. En général, nous…",
      low: "Attendons qu'elle soit disponible, même si nous perdons plusieurs semaines sur le calendrier.",
      high: "Démarrons sur la base d'hypothèses, même s'il faudra revoir certains choix à son arrivée.",
    },
    9: {
      theme: "Réutilisation",
      stem: "Quand nous créons une solution qui pourrait aussi servir à d'autres équipes, nous la construisons…",
      low: "Pour que d'autres puissent la réutiliser — un modèle, une méthode documentée, un composant — même si cela prend bien plus de temps que notre propre besoin ne le justifie.",
      high: "Pour notre besoin immédiat, ce qui va beaucoup plus vite, même si l'équipe suivante repart de zéro.",
    },
    10: {
      theme: "Droit à l'erreur",
      stem: "Quand une erreur d'appréciation a eu des conséquences importantes, nous avons tendance à…",
      low: "Modifier nos pratiques communes, même si cela ajoute une étape aux projets où le risque est faible.",
      high: "Ajuster notre façon de faire sur ce projet et partager l'enseignement, même s'il est ensuite appliqué différemment d'un projet à l'autre.",
    },
    11: {
      theme: "Niveau de finition",
      stem: "Une livraison est prête à 80 %. Le reste demande encore du temps. Nous…",
      low: "Attendons qu'elle soit complète, même si ceux qui l'attendent travaillent sans elle pendant des semaines.",
      high: "La mettons à disposition tout de suite, même si certains rencontrent des problèmes les premières semaines.",
    },
    12: {
      theme: "Arrêter",
      stem: "Un projet tourne depuis plusieurs mois. Les bénéfices attendus ont nettement baissé, mais l'équipe métier compte toujours sur la livraison. En général, nous…",
      low: "Menons le projet à son terme pour tenir notre engagement, même si cela mobilise du temps qui servirait ailleurs.",
      high: "Proposons à l'équipe métier d'arrêter le projet pour libérer du temps, même si cela revient sur un engagement sur lequel elle comptait.",
    },
  },

  de: {
    1: {
      theme: "Anerkennung",
      stem: "Wenn wir Projektergebnisse außerhalb des Teams vorstellen, heben wir vor allem hervor…",
      low: "Das Team als Ganzes, auch wenn einzelne Beiträge dadurch weniger sichtbar werden.",
      high: "Die Personen, die das Thema getragen haben, auch wenn die übrigen Beiträge weniger sichtbar werden.",
    },
    2: {
      theme: "Unterstützung",
      stem: "Jemand im Team kommt nicht weiter und braucht mehrere Stunden meiner Hilfe. Genau diese Stunden brauche ich, um meine eigene Zusage zu halten. Normalerweise…",
      low: "Gebe ich die nötige Zeit, damit diese Person vorankommt, auch wenn ich meine eigene Lieferung verschieben muss.",
      high: "Bringe ich meine eigene Arbeit zu Ende, auch wenn diese Person länger blockiert bleibt.",
    },
    3: {
      theme: "Vielseitigkeit und Spezialisierung",
      stem: "Um die Fähigkeiten im Team zu entwickeln, setzen wir vor allem auf…",
      low: "Vielseitigkeit: alle können ein bisschen von allem, das Team hält bei Abwesenheiten stand, aber niemand hat Zeit, in einem Gebiet wirklich in die Tiefe zu gehen.",
      high: "Spezialisierung: alle bauen echte Expertise auf, auch wenn ein Thema stockt, sobald die zuständige Person ausfällt.",
    },
    4: {
      theme: "Verantwortung",
      stem: "Wenn ein Projekt nicht die erwarteten Ergebnisse bringt, passiert meistens Folgendes…",
      low: "Das Team geht die Entscheidungen gemeinsam durch und einigt sich auf Anpassungen, auch wenn niemand persönlich für das Schiefgelaufene geradestehen muss.",
      high: "Die Person, die das Thema getragen hat, übernimmt vor den anderen die Verantwortung, auch wenn das unangenehm ist.",
    },
    5: {
      theme: "Qualität",
      stem: "Bevor eine Arbeit das Team verlässt, setzen wir auf…",
      low: "Eine Gegenlesung durch jemand anderen, auch wenn sich der Versand dadurch verzögert.",
      high: "Den Versand in der Verantwortung der Person, die sie erstellt hat, mit Gegenlesung auf Anfrage, auch wenn manche Versehen dann schwerer auffallen.",
    },
    6: {
      theme: "Undankbare Aufgaben",
      stem: "Wenn eine notwendige Aufgabe undankbar ist und niemand dafür zuständig ist, wird sie meistens…",
      low: "Von jemandem übernommen, der sich freiwillig meldet, auch wenn es oft dieselben sind.",
      high: "Zugeteilt, nachdem wir geprüft haben, wie sich die Last verteilen lässt, auch wenn das den Start verzögert.",
    },
    7: {
      theme: "Konzernwerkzeuge",
      stem: "Wenn ein Werkzeug oder eine Praxis des Konzerns einen Bedarf im Team schlecht abdeckt, ist unser erster Reflex…",
      low: "Den Bedarf zu melden, damit sich die gemeinsame Lösung weiterentwickelt, auch wenn wir bis dahin mit ihren Grenzen leben müssen.",
      high: "Unsere Arbeitsweise anzupassen, um den Bedarf sofort zu decken, auch wenn unsere Praxis dann von der anderer Teams abweicht.",
    },
    8: {
      theme: "Tempo",
      stem: "Ein Projekt könnte starten, aber die Fachperson, die wir für die ersten Entscheidungen brauchen, ist nicht verfügbar. Normalerweise…",
      low: "Warten wir, bis diese Person verfügbar ist, auch wenn wir mehrere Wochen im Zeitplan verlieren.",
      high: "Starten wir auf Basis von Annahmen, auch wenn wir einige Entscheidungen revidieren müssen, sobald sie dazukommt.",
    },
    9: {
      theme: "Wiederverwendung",
      stem: "Wenn wir eine Lösung bauen, die auch anderen Teams dienen könnte, bauen wir sie…",
      low: "So, dass andere sie später wiederverwenden können — eine Vorlage, eine dokumentierte Methode, ein Baustein — auch wenn das weit mehr Zeit kostet, als unser eigener Bedarf rechtfertigt.",
      high: "Für unseren unmittelbaren Bedarf, was deutlich schneller geht, auch wenn das nächste Team wieder bei null anfängt.",
    },
    10: {
      theme: "Recht auf Fehler",
      stem: "Wenn eine Fehleinschätzung spürbare Folgen hatte, neigen wir dazu…",
      low: "Unsere gemeinsamen Praktiken zu ändern, auch wenn das Projekten mit geringem Risiko einen Schritt mehr aufbürdet.",
      high: "Unser Vorgehen in diesem Projekt anzupassen und die Lehre zu teilen, auch wenn sie danach von Projekt zu Projekt unterschiedlich angewandt wird.",
    },
    11: {
      theme: "Fertigstellungsgrad",
      stem: "Eine Lieferung ist zu 80 % fertig. Der Rest braucht noch Zeit. Wir…",
      low: "Warten, bis sie vollständig ist, auch wenn die Wartenden wochenlang ohne sie arbeiten.",
      high: "Stellen sie sofort bereit, auch wenn einige in den ersten Wochen auf Probleme stoßen.",
    },
    12: {
      theme: "Abbrechen",
      stem: "Ein Projekt läuft seit mehreren Monaten. Der erwartete Nutzen ist deutlich gesunken, aber der Fachbereich rechnet weiter mit der Lieferung. Normalerweise…",
      low: "Führen wir das Projekt zu Ende, um unsere Zusage zu halten, auch wenn das Zeit bindet, die anderen Prioritäten dienen könnte.",
      high: "Schlagen wir dem Fachbereich vor, das Projekt zu stoppen, um Zeit freizumachen, auch wenn wir damit eine Zusage aufkündigen, auf die er gezählt hat.",
    },
  },
};
