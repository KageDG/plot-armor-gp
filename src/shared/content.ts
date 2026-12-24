// Alle Spieldaten: Figuren, Items, Perks, Talismane. Parodien auf Shonen-Klischees, alles Eigenkreationen.
import { T } from './lang.ts';
export interface CharDef {
  id: string; name: string; title: string; quote: string; desc: string;
  ult: string; ultDesc: string; shout: string;
  /** Welches Genre-Klischee wird hier veralbert? */ typ: string;
  /** Sprüche: Start, Treffer gelandet, selbst getroffen, Sieg, Niederlage */ say: [string, string, string, string, string];
  color: string; color2: string;
  /** 1..5 */ tempo: number; schub: number; griff: number; wucht: number; aura: number;
}
type Texts = Pick<CharDef, 'name' | 'title' | 'quote' | 'desc' | 'ult' | 'ultDesc' | 'shout' | 'typ' | 'say'>;
export const CHARS: CharDef[] = [
  { id: 'kenta', color: '#ff4a2e', color2: '#ffd23e', tempo: 3, schub: 3, griff: 3, wucht: 3, aura: 5,
    ...T({ name: "Kenta McMain", title: "The Chosen Main Character", quote: "“I NEVER give up!” (episode 1 of 900)", desc: "Screams every attack before doing it. Cannot lose, because the script won't allow it.", ult: "PLOT ARMOR", ultDesc: "4 seconds invincible with nonstop turbo", shout: "THE SCRIPT IS ON MY SIDE!!", typ: "power-up heroes who win by yelling louder", say: ["I'm gonna be the BEST!", "That was just my warm-up scream!", "Impossible! That's not in the script!", "Just like it says on page 412!", "To be continued …"] },
      { name: "Kenta Hauptrolle", title: "Der Auserwählte", quote: "„Ich gebe NIEMALS auf!“ (Folge 1 von 900)", desc: "Schreit seine Angriffe, bevor er sie macht. Verliert nie, weil das Drehbuch es verbietet.", ult: "PLOT ARMOR", ultDesc: "4 Sekunden unverwundbar und Dauer-Turbo", shout: "DAS DREHBUCH IST MIT MIR!!", typ: "Power-up-Helden, die durch lauteres Schreien gewinnen", say: ["Ich werde der BESTE!", "Das war erst mein Aufwärmschrei!", "Unmöglich! Im Drehbuch stand das anders!", "Wie auf Seite 412 geschrieben!", "Fortsetzung folgt …"] }) as Texts },
  { id: 'mochi', color: '#ff7ac2', color2: '#8df0e0', tempo: 2, schub: 5, griff: 5, wucht: 1, aura: 4,
    ...T({ name: "Mochi Miracle", title: "Hero Student, Class 9-Z", quote: "“My power? Slightly warm toast!”", desc: "Everyone at hero school can level a building. She does breakfast. Always late, always with toast.", ult: "CRUMBS OF JUSTICE", ultDesc: "Three homing hearts hunt down everyone ahead", shout: "JUSTICE! COURAGE! CARBS!", typ: "superhero schools where someone gets the useless power", say: ["Late for class again!", "Served warm!", "My license is still pending!", "Extra credit, please!", "Can I redo the exam?"] },
      { name: "Mochi Miracle", title: "Heldenschülerin, 9-Z", quote: "„Meine Kraft? Lauwarmer Toast!“", desc: "An der Heldenschule sprengt jeder ein Hochhaus. Sie macht Frühstück. Immer zu spät, immer mit Toast.", ult: "KRÜMEL DER GERECHTIGKEIT", ultDesc: "Drei zielsuchende Herzen jagen alle vor dir", shout: "GERECHTIGKEIT! MUT! KOHLENHYDRATE!", typ: "Heldenschulen, an denen jemand die nutzlose Kraft abkriegt", say: ["Schon wieder zu spät!", "Warm serviert!", "Mein Ausweis ist noch in Arbeit!", "Das gibt Zusatzpunkte!", "Darf ich die Prüfung wiederholen?"] }) as Texts },
  { id: 'blech', color: '#ff9a1f', color2: '#e8edf2', tempo: 4, schub: 2, griff: 2, wucht: 5, aura: 3,
    ...T({ name: "Unit B-07", title: "Final Boss, Form 3 of 37", quote: "“PLEASE WAIT. TRANSFORMING.”", desc: "Each form was supposed to be stronger. The budget ran out after form three.", ult: "FINAL FORM (DRAFT)", ultDesc: "A salvo of five rocket fists straight ahead", shout: "THIS IS NOT EVEN FORM FOUR!", typ: "villains with a stronger form after every defeat", say: ["LOADING VILLAIN SPEECH.", "HIT. PLEASE REACT DRAMATICALLY.", "THIS WAS ONLY FORM TWO.", "WORLD DOMINATED. NOW WHAT.", "NEXT FORM IN 5 TO 9 EPISODES."] },
      { name: "Einheit B-07", title: "Endgegner, Form 3 von 37", quote: "„BITTE WARTEN. VERWANDLUNG LÄUFT.“", desc: "Jede Form sollte stärker werden. Nach Form drei war das Budget alle.", ult: "LETZTE FORM (ENTWURF)", ultDesc: "Salve aus fünf Raketenfäusten nach vorn", shout: "DAS IST NOCH NICHT MAL FORM VIER!", typ: "Schurken mit einer stärkeren Form nach jeder Niederlage", say: ["LADE SCHURKENREDE.", "TREFFER. BITTE DRAMATISCH REAGIEREN.", "DAS WAR NUR FORM ZWEI.", "WELT BEHERRSCHT. UND JETZT?", "NÄCHSTE FORM IN 5 BIS 9 FOLGEN."] }) as Texts },
  { id: 'kuro', color: '#7b4dff', color2: '#39f0c8', tempo: 4, schub: 4, griff: 4, wucht: 1, aura: 3,
    ...T({ name: "Kuro Mistcat", title: "Definitely Not a Ninja", quote: "“You never saw me.” *waves*", desc: "Master of stealth. Wears glowing purple, a scarf and a neon sign.", ult: "SHADOW INTERNS", ultDesc: "Invisible plus turbo, decoys block the road", shout: "UNPAID DOPPELGANGERS, GO!", typ: "ninjas who never actually hide", say: ["Nobody can see me. *glows*", "That was the wind.", "How did you find me?!", "I was never here. First place wasn't either.", "Vanishing … now. *still there*"] },
      { name: "Kuro Nebelkatz", title: "Ganz sicher kein Ninja", quote: "„Du hast mich nie gesehen.“ *winkt*", desc: "Meister der Tarnung. Trägt leuchtendes Lila, einen Schal und ein Neonschild.", ult: "SCHATTEN-PRAKTIKANTEN", ultDesc: "Unsichtbar plus Turbo, Doppelgänger blockieren die Strecke", shout: "UNBEZAHLTE DOPPELGÄNGER, LOS!", typ: "Ninjas, die sich nie wirklich verstecken", say: ["Niemand sieht mich. *leuchtet*", "Das war der Wind.", "Wie hast du mich gefunden?!", "Ich war nie hier. Platz 1 auch nicht.", "Verschwinden … jetzt. *steht noch da*"] }) as Texts },
  { id: 'tora', color: '#2f7bff', color2: '#ff9f2e', tempo: 5, schub: 1, griff: 2, wucht: 5, aura: 3,
    ...T({ name: "Captain Tora", title: "Pirate of the 7 Highways", quote: "“The treasure is close! Probably!”", desc: "Has been looking for the legendary treasure for 1,100 chapters. It's in the back of his truck.", ult: "FULL SAIL AHEAD", ultDesc: "Grows huge and rams everyone off the map", shout: "ALL HANDS ON THE ONLY DECK!", typ: "pirate epics that never reach the treasure", say: ["Set sail! On asphalt!", "That's going in the ship's log!", "Man overboard! It's me!", "X marks first place!", "Only 900 more chapters …"] },
      { name: "Käpt’n Tora", title: "Pirat der 7 Autobahnen", quote: "„Der Schatz ist nah! Wahrscheinlich!“", desc: "Sucht seit 1.100 Kapiteln den legendären Schatz. Er liegt hinten in seinem LKW.", ult: "VOLLE SEGEL VORAUS", ultDesc: "Wird riesig und rammt alle von der Karte", shout: "ALLE MANN AN DAS EINZIGE DECK!", typ: "Piratensagas, die nie beim Schatz ankommen", say: ["Segel setzen! Auf Asphalt!", "Das kommt ins Logbuch!", "Mann über Bord! Ich bin’s!", "Das X markiert Platz 1!", "Nur noch 900 Kapitel …"] }) as Texts },
  { id: 'umeko', color: '#3fae5a', color2: '#ffe9c4', tempo: 3, schub: 4, griff: 4, wucht: 2, aura: 4,
    ...T({ name: "Granny Umeko", title: "Secretly the Strongest", quote: "“The weights stay on.”", desc: "Teaches by washing dishes. Beat up a demon king in 1974 and hung his horns on the roof.", ult: "1000-YEAR BROTH", ultDesc: "Floods the road behind you with slippery soup", shout: "FINISH YOUR PLATE FIRST!", typ: "tiny old masters stronger than the whole cast", say: ["First lesson: overtaking.", "That was my little finger.", "Oh, that tickles.", "Now do the dishes.", "I still had the weights on!"] },
      { name: "Oma Umeko", title: "Heimlich die Stärkste", quote: "„Die Gewichte bleiben dran.“", desc: "Unterrichtet per Abwasch. Hat 1974 einen Dämonenkönig verprügelt und seine Hörner aufs Dach gehängt.", ult: "1000-JAHRE-BRÜHE", ultDesc: "Flutet die Strecke hinter dir mit rutschiger Suppe", shout: "ERST WIRD AUFGEGESSEN!", typ: "winzige alte Meister, die stärker sind als alle anderen", say: ["Erste Lektion: Überholen.", "Das war mein kleiner Finger.", "Ach, das kitzelt.", "Und jetzt wird abgewaschen.", "Ich hatte die Gewichte noch dran!"] }) as Texts },
  { id: 'luna', color: '#22c7ff', color2: '#ff5fa8', tempo: 3, schub: 4, griff: 3, wucht: 2, aura: 5,
    ...T({ name: "Luna Loud", title: "Monster Hunter, Lead Guitar", quote: "“Technique 47, Verse 3, Extended Mix!”", desc: "Hunts monsters by night. Her attack names are longer than the fights.", ult: "ENCORE", ultDesc: "A sound wave blasts everyone nearby off the road", shout: "MOONLIGHT SOLO, TAKE NINETY-NINE!", typ: "monster hunters with endlessly long attack names", say: ["Tonight we hunt! Two, three, four!", "And that was only the chorus!", "I hadn't finished the attack name!", "Thank you, monsters! Good night!", "Encore … please?"] },
      { name: "Luna Laut", title: "Monsterjägerin, Leadgitarre", quote: "„Technik 47, Strophe 3, Extended Mix!“", desc: "Jagt nachts Monster. Ihre Attackennamen dauern länger als die Kämpfe.", ult: "ZUGABE", ultDesc: "Schallwelle wirft alle in der Nähe aus der Bahn", shout: "MONDSCHEIN-SOLO, TAKE 99!", typ: "Monsterjäger mit endlos langen Attackennamen", say: ["Heute wird gejagt! Zwei, drei, vier!", "Und das war erst der Refrain!", "Ich war mit dem Namen noch nicht fertig!", "Danke, Monster! Gute Nacht!", "Zugabe … bitte?"] }) as Texts },
  { id: 'guenther', color: '#c026d3', color2: '#ffd84a', tempo: 4, schub: 3, griff: 1, wucht: 4, aura: 4,
    ...T({ name: "Günther Pompadour", title: "Grandmaster of Posing", quote: "“My willpower has biceps.”", desc: "Can stop time with a single pose. And every conversation.", ult: "POSE OF DESTINY", ultDesc: "Time crawls for 3 seconds, except for you", shout: "BEHOLD. THIS. ANGLE.", typ: "muscle heroes who pose more than they punch", say: ["Observe my starting pose!", "Defeated by this very angle!", "Not the HAIR!", "Victory looks good on me.", "I lose with excellent posture."] },
      { name: "Günther Pompadour", title: "Großmeister der Posen", quote: "„Mein Wille hat einen Bizeps.“", desc: "Kann mit einer Pose die Zeit anhalten. Und jedes Gespräch.", ult: "POSE DES SCHICKSALS", ultDesc: "Die Zeit kriecht 3 Sekunden, nur du nicht", shout: "BESTAUNE. DIESEN. WINKEL.", typ: "Muskelhelden, die mehr posieren als zuschlagen", say: ["Betrachte meine Startpose!", "Von diesem Winkel besiegt!", "Nicht die FRISUR!", "Der Sieg steht mir.", "Ich verliere mit Haltung."] }) as Texts },
];
export const charIndex = (id: string) => Math.max(0, CHARS.findIndex(c => c.id === id));

export enum Item { None, Ramen, Fisch, Brief, Onigiri, Schild, Meteor, Filler, Kaiju }
export const ITEMS: { name: string; desc: string; color: string; w: [number, number] }[] = [
  { name: '', desc: '', color: '#fff', w: [0, 0] },
  { name: T('Power Ramen', 'Energie-Ramen'), desc: 'Turbo', color: '#ffb02e', w: [2, 5] },
  { name: T('Bouncing Taiyaki', 'Prell-Taiyaki'), desc: T('Bounces off walls', 'Prallt von Wänden ab'), color: '#e08a3c', w: [4, 3] },
  { name: T('Love Letter', 'Liebesbrief'), desc: T('Homing', 'Zielsuchend'), color: '#ff5f9e', w: [1.5, 4] },
  { name: T('Slippery Onigiri', 'Rutsch-Onigiri'), desc: T('Trap', 'Falle'), color: '#f4f4f0', w: [5, 1] },
  { name: T('Aura Shield', 'Aura-Schild'), desc: T('Blocks one hit', 'Blockt einen Treffer'), color: '#4fd8ff', w: [4, 1.5] },
  { name: T('Plot Meteor', 'Handlungs-Meteor'), desc: T('Hits first place', 'Trifft den Ersten'), color: '#ff5a2a', w: [0, 1.6] },
  { name: T('Filler Episode', 'Filler-Folge'), desc: T('Slows everyone ahead', 'Bremst alle vor dir'), color: '#b0b4c4', w: [0, 2] },
  { name: T('Kaiju Pill', 'Kaiju-Pille'), desc: T('Giant mode', 'Riesenmodus'), color: '#7be04a', w: [0, 2.2] },
];

export interface Mods { top: number; accel: number; grip: number; drift: number; boost: number; aura: number; magnet: number; offroad: number; slip: number; tough: number; trick: number; luck: number; twin: number; revenge: number; lapShield: number; weight: number }
export interface PerkDef { id: string; name: string; desc: string; rare: 0 | 1 | 2; max: number; icon: string; apply(m: Mods): void }
export const PERKS: PerkDef[] = [
  { id: 'gewichte', name: T('Weights Off', 'Gewichte abgelegt'), desc: T('+4% speed. Allegedly 200 kg each.', '+4 % Tempo. Wogen angeblich je 200 kg.'), rare: 0, max: 3, icon: 'speed', apply: m => { m.top *= 1.04; } },
  { id: 'montage', name: T('Training Montage', 'Trainingsmontage'), desc: T('+22% acceleration', '+22 % Beschleunigung'), rare: 0, max: 3, icon: 'up', apply: m => { m.accel *= 1.22; } },
  { id: 'driftdaemon', name: T('Drift Demon', 'Drift-Dämon'), desc: T('Drift turbos charge 35% faster', 'Drift-Turbos laden 35 % schneller'), rare: 0, max: 2, icon: 'drift', apply: m => { m.drift *= 1.35; } },
  { id: 'freundschaft', name: T('Power of Friendship', 'Kraft der Freundschaft'), desc: T('Turbos last 30% longer', 'Turbos halten 30 % länger'), rare: 0, max: 2, icon: 'heart', apply: m => { m.boost *= 1.3; } },
  { id: 'magnet', name: T('Magnet Aura', 'Magnet-Aura'), desc: T('Pulls in aura orbs from afar', 'Zieht Aura-Kugeln von weitem an'), rare: 0, max: 1, icon: 'magnet', apply: m => { m.magnet += 4.5; } },
  { id: 'dickkopf', name: T('Thick Skull', 'Dickkopf'), desc: T('Hits last half as long', 'Treffer halten nur halb so lang'), rare: 0, max: 1, icon: 'shield', apply: m => { m.tough *= 0.5; } },
  { id: 'querfeld', name: T('Shortcut Through Grass', 'Abkürzung durchs Gras'), desc: T('Barely slower off the road', 'Neben der Strecke kaum langsamer'), rare: 0, max: 1, icon: 'leaf', apply: m => { m.offroad = 0.88; } },
  { id: 'windschatten', name: T('Slipstream Technique', 'Windschatten-Technik'), desc: T('Double slipstream', 'Doppelter Windschatten'), rare: 0, max: 1, icon: 'wind', apply: m => { m.slip *= 2; } },
  { id: 'monolog', name: T('Inner Monologue', 'Innerer Monolog'), desc: T('+45% aura', '+45 % Aura'), rare: 1, max: 2, icon: 'aura', apply: m => { m.aura *= 1.45; } },
  { id: 'rache', name: T('Revenge Arc', 'Rache-Arc'), desc: T('Instant turbo after every hit you take', 'Nach jedem Treffer sofort Turbo'), rare: 1, max: 1, icon: 'fire', apply: m => { m.revenge = 1; } },
  { id: 'zwilling', name: T('Twin Technique', 'Zwillingstechnik'), desc: T('40% chance to keep an item', '40 % Chance, ein Item zu behalten'), rare: 1, max: 1, icon: 'twin', apply: m => { m.twin = 0.4; } },
  { id: 'rundenschild', name: T('Lap Shield', 'Rundenschild'), desc: T('A shield every new lap', 'Jede neue Runde ein Schild'), rare: 1, max: 1, icon: 'shield', apply: m => { m.lapShield = 1; } },
  { id: 'maestro', name: T('Trick Maestro', 'Trick-Maestro'), desc: T('Tricks give double turbo', 'Tricks geben doppelten Turbo'), rare: 1, max: 1, icon: 'star', apply: m => { m.trick *= 2; } },
  { id: 'glueck', name: T('Prophecy', 'Prophezeiung'), desc: T('Better items, even in first place', 'Bessere Items, auch auf Platz 1'), rare: 2, max: 1, icon: 'luck', apply: m => { m.luck = 0.5; } },
  { id: 'finale', name: T('Final Form', 'Letzte Form'), desc: T('+7% speed, +20% aura, hair flaps harder', '+7 % Tempo, +20 % Aura, Haare flattern stärker'), rare: 2, max: 1, icon: 'crown', apply: m => { m.top *= 1.07; m.aura *= 1.2; } },
];
/** In-Rennen-XP bis Stufe n+1 */
export const LEVEL_XP = [55, 130, 225, 340, 480, 650];

export interface Talisman { id: string; name: string; desc: string; cost: number; apply(m: Mods): void }
export const TALISMANS: Talisman[] = [
  { id: 'none', name: T('No Talisman', 'Kein Talisman'), desc: T('Pure and honest', 'Pur und ehrlich'), cost: 0, apply: () => {} },
  { id: 'glocke', name: T('Cat Bell', 'Katzenglocke'), desc: T('+15% aura', '+15 % Aura'), cost: 150, apply: m => { m.aura *= 1.15; } },
  { id: 'daruma', name: T('Stubborn Daruma', 'Sturer Daruma'), desc: T('Hits 25% shorter', 'Treffer 25 % kürzer'), cost: 250, apply: m => { m.tough *= 0.75; } },
  { id: 'faecher', name: T('Storm Fan', 'Sturmfächer'), desc: T('+12% acceleration', '+12 % Beschleunigung'), cost: 350, apply: m => { m.accel *= 1.12; } },
  { id: 'reifen', name: T('Blessed Tyre', 'Gesegneter Reifen'), desc: T('Drift charges 12% faster', 'Drift lädt 12 % schneller'), cost: 450, apply: m => { m.drift *= 1.12; } },
  { id: 'feder', name: T('Phoenix Feather', 'Phönixfeder'), desc: T('Turbos last 10% longer', 'Turbos halten 10 % länger'), cost: 600, apply: m => { m.boost *= 1.1; } },
  { id: 'schriftrolle', name: T('Last Scroll', 'Letzte Schriftrolle'), desc: T('+2% speed', '+2 % Tempo'), cost: 900, apply: m => { m.top *= 1.02; } },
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
export const BOT_NAMES = [T('Side Character A', 'Nebenfigur A'), T('Rival with Trauma', 'Rivale mit Trauma'), T('Class President', 'Klassensprecher'), T('The Quiet One', 'Der stille Typ'), T('Plush Bunny 3000', 'Stoffhase 3000'), T('Dad (missing)', 'Vater (verschollen)'), T('Cousin from Osaka', 'Cousin aus Osaka'), T('Evil Twin', 'Böser Zwilling'), T('Extra #14', 'Statist #14'), T('Teacher Tanuki', 'Lehrer Tanuki'), T('Sister (cool)', 'Schwester (cool)'), T('Bento Bandit', 'Bento-Bandit'), T('Smoking Mentor', 'Rauchender Mentor'), T('Voice Actor', 'Synchronsprecher')];
