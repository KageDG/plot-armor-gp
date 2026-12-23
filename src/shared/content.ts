// Alle Spieldaten: Figuren, Items, Perks, Talismane. Reine Parodie auf Genre-Klischees, alles Eigenkreationen.
export interface CharDef {
  id: string; name: string; title: string; quote: string; desc: string;
  ult: string; ultDesc: string; shout: string;
  /** Welches Genre-Klischee wird hier veralbert? */ typ: string;
  /** Sprüche: Start, Treffer gelandet, selbst getroffen, Sieg, Niederlage */ say: [string, string, string, string, string];
  color: string; color2: string;
  /** 1..5 */ tempo: number; schub: number; griff: number; wucht: number; aura: number;
}
export const CHARS: CharDef[] = [
  { id: 'kenta', name: 'Kenta Hauptrolle', title: 'Der Auserwählte', quote: '„Ich gebe NIEMALS auf!“ (Folge 1 von 900)', desc: 'Schreit seine Angriffe, bevor er sie macht. Verliert nie, weil das Drehbuch es verbietet.', ult: 'PLOT ARMOR', ultDesc: '4 Sekunden unverwundbar und Dauer-Turbo', shout: 'DAS DREHBUCH IST MIT MIR!!', typ: "Shonen-Helden, die nie verlieren dürfen", say: ["Ich werde der BESTE!", "Das war erst mein Aufwärmschrei!", "Unmöglich! Im Drehbuch stand das anders!", "Wie auf Seite 412 geschrieben!", "Fortsetzung folgt …"], color: '#ff4a2e', color2: '#ffd23e', tempo: 3, schub: 3, griff: 3, wucht: 3, aura: 5 },
  { id: 'mochi', name: 'Mochi Miracle', title: 'Magical Girl (Teilzeit)', quote: '„Im Namen der Nachmittagsschicht!“', desc: 'Rettet die Welt zwischen 16 und 20 Uhr. Danach Hausaufgaben.', ult: 'GLITZER-NOVA', ultDesc: 'Drei zielsuchende Herzen jagen alle vor dir', shout: 'LIEBE! FREUNDSCHAFT! KOLLATERALSCHADEN!', typ: "Magical Girls mit Nebenjob", say: ["Schicht beginnt, Welt retten!", "Im Namen der Überstunden!", "Mein Kostüm ist nur geliehen!", "Feierabend! Mit Sternchen!", "Das zieht mir der Chef ab …"], color: '#ff7ac2', color2: '#8df0e0', tempo: 2, schub: 5, griff: 5, wucht: 1, aura: 4 },
  { id: 'blech', name: 'Einheit B-07', title: 'Mecha mit Trennungsangst', quote: '„BITTE STEIG NICHT WIEDER AUS.“', desc: '18 Meter Kampfroboter, im Budget leider auf Toastergröße gekürzt.', ult: 'VOLLE BREITSEITE', ultDesc: 'Salve aus fünf Raketenfäusten nach vorn', shout: 'ALLE KANONEN! AUCH DIE AUS PAPPE!', typ: "Mecha-Serien ohne Budget", say: ["PILOT AN BORD? BITTE?", "TREFFER. ANIMATION WIEDERVERWENDET.", "KLEBEBAND BEI 12 PROZENT", "SIEG. BITTE NICHT AUSSTEIGEN.", "STUDIO IST PLEITE."], color: '#ff9a1f', color2: '#e8edf2', tempo: 4, schub: 2, griff: 2, wucht: 5, aura: 3 },
  { id: 'kuro', name: 'Kuro Nebelkatz', title: 'Ninja (streng geheim)', quote: '„Du hast mich nie gesehen.“ *winkt*', desc: 'Meister der Tarnung. Trägt dazu leuchtendes Lila.', ult: 'SCHATTEN-PRAKTIKANTEN', ultDesc: 'Unsichtbar plus Turbo, Doppelgänger blockieren die Strecke', shout: 'UNBEZAHLTE DOPPELGÄNGER, LOS!', typ: "Ninjas, die sich nicht verstecken können", say: ["Niemand sieht mich. *leuchtet*", "Das war der Wind.", "Wie hast du mich gefunden?!", "Ich war nie hier. Platz 1 auch nicht.", "Verschwinden … jetzt. *steht noch da*"], color: '#7b4dff', color2: '#39f0c8', tempo: 4, schub: 4, griff: 4, wucht: 1, aura: 3 },
  { id: 'tora', name: 'Tora Tonnage', title: 'Isekai-Trucker', quote: '„Ich liefere. Meistens in andere Welten.“', desc: 'Hat 412 Hauptfiguren in Fantasy-Reiche befördert. Unfallfrei, sagt er.', ult: 'ISEKAI-EXPRESS', ultDesc: 'Wird riesig und rammt alle in eine andere Welt', shout: 'EXPRESSLIEFERUNG INS JENSEITS!', typ: "den LKW, mit dem jedes Isekai anfängt", say: ["Lieferung ist unterwegs!", "Bitte hier unterschreiben!", "Hey, das ist MEIN Job!", "Pünktlich. Wie das Schicksal.", "Empfänger nicht angetroffen …"], color: '#2f7bff', color2: '#ff9f2e', tempo: 5, schub: 1, griff: 2, wucht: 5, aura: 3 },
  { id: 'umeko', name: 'Oma Umeko', title: 'Geheime Endgegnerin', quote: '„Zu meiner Zeit sind wir ohne Räder gefahren.“', desc: 'Betreibt eine Nudelbude. Hat 1974 einen Dämonenkönig verprügelt.', ult: '1000-JAHRE-BRÜHE', ultDesc: 'Flutet die Strecke hinter dir mit rutschiger Suppe', shout: 'ERST WIRD AUFGEGESSEN!', typ: "harmlose Omas, die heimlich Endgegner sind", say: ["Ich fahr nur kurz einkaufen.", "Früher hätte das wehgetan.", "Ach, das kitzelt.", "Und jetzt wird abgewaschen.", "Ich hab die Gewichte noch dran!"], color: '#3fae5a', color2: '#ffe9c4', tempo: 3, schub: 4, griff: 4, wucht: 2, aura: 4 },
  { id: 'luna', name: 'Luna Lautstark', title: 'Idol auf Welttournee', quote: '„Seid ihr LAUT heute Abend?!“', desc: 'Ihr Kart ist eine Bühne. Ihre Bühne ist ein Problem.', ult: 'ZUGABE', ultDesc: 'Schallwelle wirft alle in der Nähe aus der Bahn', shout: 'UND JETZT ALLE!!!', typ: "Idols, die alles zur Show machen", say: ["Seid ihr BEREIT?!", "Danke, ihr wart toll!", "Das gehört zur Choreo!", "DAS IST FÜR EUCH!", "Zugabe … bitte?"], color: '#22c7ff', color2: '#ff5fa8', tempo: 3, schub: 4, griff: 3, wucht: 2, aura: 5 },
  { id: 'guenther', name: 'Günther Pompadour', title: 'Meister der Posen', quote: '„Mein Wille hat einen Bizeps.“', desc: 'Kann mit einer Pose die Zeit anhalten. Und jedes Gespräch.', ult: 'POSE DES SCHICKSALS', ultDesc: 'Die Zeit kriecht 3 Sekunden, nur du nicht', shout: 'BESTAUNE. DIESEN. WINKEL.', typ: "Muskelmänner, die für alles posieren", say: ["Betrachte meine Startpose!", "Von diesem Winkel besiegt!", "Nicht die FRISUR!", "Der Sieg steht mir.", "Ich verliere mit Haltung."], color: '#c026d3', color2: '#ffd84a', tempo: 4, schub: 3, griff: 1, wucht: 4, aura: 4 },
];
export const charIndex = (id: string) => Math.max(0, CHARS.findIndex(c => c.id === id));

export enum Item { None, Ramen, Fisch, Brief, Onigiri, Schild, Meteor, Filler, Kaiju }
export const ITEMS: { name: string; desc: string; color: string; w: [number, number] }[] = [
  { name: '', desc: '', color: '#fff', w: [0, 0] },
  { name: 'Energie-Ramen', desc: 'Turbo', color: '#ffb02e', w: [2, 5] },
  { name: 'Prell-Taiyaki', desc: 'Prallt von Wänden ab', color: '#e08a3c', w: [4, 3] },
  { name: 'Liebesbrief', desc: 'Zielsuchend', color: '#ff5f9e', w: [1.5, 4] },
  { name: 'Rutsch-Onigiri', desc: 'Falle', color: '#f4f4f0', w: [5, 1] },
  { name: 'Aura-Schild', desc: 'Blockt einen Treffer', color: '#4fd8ff', w: [4, 1.5] },
  { name: 'Handlungs-Meteor', desc: 'Trifft den Ersten', color: '#ff5a2a', w: [0, 1.6] },
  { name: 'Filler-Folge', desc: 'Bremst alle vor dir', color: '#b0b4c4', w: [0, 2] },
  { name: 'Kaiju-Pille', desc: 'Riesenmodus', color: '#7be04a', w: [0, 2.2] },
];

export interface Mods { top: number; accel: number; grip: number; drift: number; boost: number; aura: number; magnet: number; offroad: number; slip: number; tough: number; trick: number; luck: number; twin: number; revenge: number; lapShield: number; weight: number }
export interface PerkDef { id: string; name: string; desc: string; rare: 0 | 1 | 2; max: number; icon: string; apply(m: Mods): void }
export const PERKS: PerkDef[] = [
  { id: 'gewichte', name: 'Gewichte abgelegt', desc: '+4 % Tempo. Wogen angeblich je 200 kg.', rare: 0, max: 3, icon: 'speed', apply: m => { m.top *= 1.04; } },
  { id: 'montage', name: 'Trainingsmontage', desc: '+22 % Beschleunigung', rare: 0, max: 3, icon: 'up', apply: m => { m.accel *= 1.22; } },
  { id: 'driftdaemon', name: 'Drift-Dämon', desc: 'Drift-Turbos laden 35 % schneller', rare: 0, max: 2, icon: 'drift', apply: m => { m.drift *= 1.35; } },
  { id: 'freundschaft', name: 'Kraft der Freundschaft', desc: 'Turbos halten 30 % länger', rare: 0, max: 2, icon: 'heart', apply: m => { m.boost *= 1.3; } },
  { id: 'magnet', name: 'Magnet-Aura', desc: 'Zieht Aura-Kugeln von weitem an', rare: 0, max: 1, icon: 'magnet', apply: m => { m.magnet += 4.5; } },
  { id: 'dickkopf', name: 'Dickkopf', desc: 'Treffer halten nur halb so lang', rare: 0, max: 1, icon: 'shield', apply: m => { m.tough *= 0.5; } },
  { id: 'querfeld', name: 'Abkürzung durchs Gras', desc: 'Neben der Strecke kaum langsamer', rare: 0, max: 1, icon: 'leaf', apply: m => { m.offroad = 0.88; } },
  { id: 'windschatten', name: 'Windschatten-Technik', desc: 'Doppelter Windschatten', rare: 0, max: 1, icon: 'wind', apply: m => { m.slip *= 2; } },
  { id: 'monolog', name: 'Innerer Monolog', desc: '+45 % Aura', rare: 1, max: 2, icon: 'aura', apply: m => { m.aura *= 1.45; } },
  { id: 'rache', name: 'Rache-Arc', desc: 'Nach jedem Treffer sofort Turbo', rare: 1, max: 1, icon: 'fire', apply: m => { m.revenge = 1; } },
  { id: 'zwilling', name: 'Zwillingstechnik', desc: '40 % Chance, ein Item zu behalten', rare: 1, max: 1, icon: 'twin', apply: m => { m.twin = 0.4; } },
  { id: 'rundenschild', name: 'Rundenschild', desc: 'Jede neue Runde ein Schild', rare: 1, max: 1, icon: 'shield', apply: m => { m.lapShield = 1; } },
  { id: 'maestro', name: 'Trick-Maestro', desc: 'Tricks geben doppelten Turbo', rare: 1, max: 1, icon: 'star', apply: m => { m.trick *= 2; } },
  { id: 'glueck', name: 'Prophezeiung', desc: 'Bessere Items, auch auf Platz 1', rare: 2, max: 1, icon: 'luck', apply: m => { m.luck = 0.5; } },
  { id: 'finale', name: 'Letzte Form', desc: '+7 % Tempo, +20 % Aura, Haare flattern stärker', rare: 2, max: 1, icon: 'crown', apply: m => { m.top *= 1.07; m.aura *= 1.2; } },
];
/** In-Rennen-XP bis Stufe n+1 */
export const LEVEL_XP = [55, 130, 225, 340, 480, 650];

export interface Talisman { id: string; name: string; desc: string; cost: number; apply(m: Mods): void }
export const TALISMANS: Talisman[] = [
  { id: 'none', name: 'Kein Talisman', desc: 'Pur und ehrlich', cost: 0, apply: () => {} },
  { id: 'glocke', name: 'Katzenglocke', desc: '+15 % Aura', cost: 150, apply: m => { m.aura *= 1.15; } },
  { id: 'daruma', name: 'Sturer Daruma', desc: 'Treffer 25 % kürzer', cost: 250, apply: m => { m.tough *= 0.75; } },
  { id: 'faecher', name: 'Sturmfächer', desc: '+12 % Beschleunigung', cost: 350, apply: m => { m.accel *= 1.12; } },
  { id: 'reifen', name: 'Gesegneter Reifen', desc: 'Drift lädt 12 % schneller', cost: 450, apply: m => { m.drift *= 1.12; } },
  { id: 'feder', name: 'Phönixfeder', desc: 'Turbos halten 10 % länger', cost: 600, apply: m => { m.boost *= 1.1; } },
  { id: 'schriftrolle', name: 'Letzte Schriftrolle', desc: '+2 % Tempo', cost: 900, apply: m => { m.top *= 1.02; } },
];

/** Dauerhafter Aufbau: [Tempo, Schub, Griff, Aura] je 0..8, Talisman-Index */
export type Build = [number, number, number, number, number];
export function baseMods(): Mods { return { top: 1, accel: 1, grip: 1, drift: 1, boost: 1, aura: 1, magnet: 0, offroad: 0.55, slip: 1, tough: 1, trick: 1, luck: 0, twin: 0, revenge: 0, lapShield: 0, weight: 1 }; }
export function computeMods(ci: number, build: Build, perks: number[]): Mods {
  const c = CHARS[ci], m = baseMods();
  m.top *= 0.976 + c.tempo * 0.008; m.accel *= 0.82 + c.schub * 0.07; m.grip *= 0.89 + c.griff * 0.04;
  m.aura *= 0.76 + c.aura * 0.08; m.weight = 0.55 + c.wucht * 0.17;
  m.drift *= 0.9 + c.griff * 0.035;
  const b = build.map(v => Math.max(0, Math.min(8, v | 0)));
  m.top *= 1 + b[0] * 0.004; m.accel *= 1 + b[1] * 0.02; m.grip *= 1 + b[2] * 0.01; m.drift *= 1 + b[2] * 0.015; m.aura *= 1 + b[3] * 0.025;
  TALISMANS[Math.min(TALISMANS.length - 1, build[4] | 0)]?.apply(m);
  for (const p of perks) PERKS[p]?.apply(m);
  return m;
}
/** Angezeigte Kampfkraft – rein kosmetisch, muss absurd klingen. */
export function power(ci: number, build: Build, perks: number[], lvl: number) {
  const c = CHARS[ci];
  return Math.round(((c.tempo + c.schub + c.griff + c.wucht + c.aura) * 41 + (build[0] + build[1] + build[2] + build[3]) * 37) * Math.pow(1.62, lvl) + perks.length * 111 + ci * 7);
}
export const BOT_NAMES = ['Nebenfigur A', 'Rivale mit Trauma', 'Klassensprecher', 'Der stille Typ', 'Stoffhase 3000', 'Vater (verschollen)', 'Cousin aus Osaka', 'Böser Zwilling', 'Statist #14', 'Lehrer Tanuki', 'Schwester (cool)', 'Bento-Bandit', 'Rauchender Mentor', 'Synchronsprecher'];
