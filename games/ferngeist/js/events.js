// Begegnungen. Jede Wahl prägt den Ferngeist (imp) und hat eine Wirkung (eff)
export const EVENTS=[
 {id:'telefon',prop:'telefon',title:'It\'s Ringing',txt:'The phone booth is ringing. The cable was cut long ago, the rust at its end is as thick as a thumb.',c:[
  {t:'Pick up and listen',imp:'takt',eff:{puls:40},r:'You hear yourself breathing, about three seconds too early.'},
  {t:'Knot the cable back together',imp:'faden',eff:{stat:'praez'},r:'At the other end someone says “thank you” and hangs up.'},
  {t:'Empty the coin slot',imp:'rost',eff:{coin:30,hp:-5},r:'Thirty coins and a molar. You put the tooth back.'}]},
 {id:'katze',prop:'katze',title:'The Cat Is Looking',txt:'A cat sits on the pedestal and stares. Not at you, but at the thing beside you.',c:[
  {t:'Pet it',imp:'bluete',eff:{hp:14},r:'It purrs in two pitches. Your Ferngeist gives it a try as well.'},
  {t:'Stare back',imp:'schatten',eff:{stat:'praez'},r:'After eleven minutes it blinks. You have won, and you don\'t know what.'},
  {t:'Let the Ferngeist take the lead',imp:'magnet',eff:{mut:1},r:'It leans in. Every hair on the cat stands up, pointing its way.'}]},
 {id:'spiegel',prop:'spiegel',title:'Middle of the Road',txt:'A man-sized mirror blocks the way. Everything in it is right. Only your Ferngeist already has a face in there.',c:[
  {t:'Remember the face',imp:'spiegel',eff:{mut:1},r:'You commit it to memory. Apparently so does it.'},
  {t:'Smash the mirror',imp:'wucht',eff:{stat:'kraft',hp:-10},r:'The shards fall a moment too slowly. Then your hand has its turn.'},
  {t:'Drape a cloth over it',imp:'schatten',eff:{evolve:1},r:'Someone is still moving under the cloth. You walk faster.'}]},
 {id:'grammophon',prop:'grammophon',title:'A Record Without a Groove',txt:'The gramophone is running. The record is perfectly smooth, and still you know the song.',c:[
  {t:'Hum along',imp:'takt',eff:{evolve:1},r:'Your Ferngeist hits the note before you do.'},
  {t:'Spin the record backwards',imp:'spiegel',eff:{maxhp:6},r:'Now it sounds like someone apologizing.'},
  {t:'Unscrew the horn',imp:'rost',eff:{relic:1,hp:-8},r:'There is something in the horn that someone hid there before you.'}]},
 {id:'brunnen',prop:'brunnen',title:'The Well Answers',txt:'You call down into it. The echo comes back, but it has improved the sentence.',c:[
  {t:'Toss in a coin',need:15,imp:'magnet',eff:{coin:-15,stat:'reich'},r:'No splash. Instead something tugs very lightly at your belt.'},
  {t:'Drink',imp:'frost',eff:{hp:18},r:'So cold that for a moment you can count your own teeth.'},
  {t:'Climb down',imp:'wucht',eff:{relic:1,hp:-12},r:'Going down takes a minute, coming up an hour. It was worth it.'}]},
 {id:'altar',prop:'altar',title:'For No One in Particular',txt:'A small altar with fresh candles. The sign says: “For whoever is next.”',c:[
  {t:'Leave something of yours',imp:'bluete',eff:{hp:-14,mut:1,stat:'potz'},r:'You leave a fingernail, an oath and a little blood. The crystal grows warm.'},
  {t:'Touch the crystal',imp:'glut',eff:{puls:60},r:'It burns. Your Ferngeist likes that very much.'},
  {t:'Snuff out the candles',imp:'schatten',eff:{stat:'tempo'},r:'In the dark you notice how many people were standing here just now.'}]},
 {id:'wahrsagerin',prop:'npc',hum:{hs:6,coat:[284,.5,.4],coatL:1},title:'Cards She Didn\'t Lay',txt:'“Sit down. I drew three cards. Two of them I don\'t know, and I painted the deck myself.”',c:[
  {t:'Turn over the left one',imp:'frost',eff:{stat:'ausd'},r:'A frozen sea. Someone is strolling across it, with your walk.'},
  {t:'Turn over the middle one',imp:'glut',eff:{stat:'kraft'},r:'A burning tower. “Oh,” she says. “I like that one.”'},
  {t:'Turn over the right one',imp:'faden',eff:{stat:'reich'},r:'A hand with six threads. Yours is the red one.'}]},
 {id:'duell',prop:'npc',hum:{hs:1,coat:[12,.7,.5]},title:'The Pose-Off',txt:'A stranger steps into your path, turns his hips by ninety degrees and puts two fingers to his temple. He waits.',c:[
  {t:'Pose better',imp:'magnet',eff:{puls:50,evolve:1},r:'You shift your weight onto a joint that doesn\'t exist. He bows.'},
  {t:'Stand perfectly still',imp:'frost',eff:{stat:'ausd'},r:'He holds out for four hours. You for four hours and one second.'},
  {t:'Knock him over',imp:'wucht',eff:{coin:25,hp:-6},r:'He falls elegantly. On the way down he loses his purse and keeps his dignity.'}]},
 {id:'schneider',prop:'npc',hum:{hs:7,coat:[170,.5,.4]},title:'The Tailor Measures Twice',txt:'He puts the tape to you first, then to the air beside you. “Something for the gentleman as well?”',c:[
  {t:'Have something fitted for the Ferngeist',need:30,imp:'faden',eff:{coin:-30,mut:1,maxhp:4},r:'It fits perfectly. You can hardly see it; your companion wears it with pride.'},
  {t:'Get dressed up yourself',need:20,imp:'spiegel',eff:{coin:-20,maxhp:10},r:'The shoulders are absurdly wide. It feels right.'},
  {t:'Decline and pocket the pincushion',imp:'rost',eff:{evolve:1},r:'He takes stock as you leave. You hear him count twice.'}]},
 {id:'kind',prop:'npc',hum:{hs:4,H:25,sh:4.4,coat:[52,.8,.6]},title:'The Child Is Drawing You',txt:'It sits on the ground and draws with chalk. It has captured you well. And behind you something big that you\'ve never seen like this.',c:[
  {t:'Ask what the big thing is',imp:'bluete',eff:{mut:1},r:'“It\'s not done yet.” That\'s all the child says.'},
  {t:'Add a detail',imp:'spiegel',eff:{evolve:1},r:'You draw a fist on it. It turns out better than anything you\'ve ever drawn.'},
  {t:'Buy the child some chalk',need:10,imp:'glut',eff:{coin:-10,hp:20},r:'It draws a sun at your feet. The stone actually gets warm.'}]},
 {id:'uhrmacher',prop:'npc',hum:{hs:5,coat:[40,.4,.34]},title:'A Clock with Thirteen Hours',txt:'“The thirteenth only runs when nobody is looking,” says the man. “I\'ve never seen it. But I noticed it was missing.”',c:[
  {t:'Buy the hour',need:35,imp:'takt',eff:{coin:-35,stat:'tempo',puls:40},r:'He slides nothing across the counter, very carefully. You pocket it.'},
  {t:'Stop the clock',imp:'rost',eff:{stat:'praez'},r:'It goes quiet. Somewhere far away someone drops something.'},
  {t:'Wait in the dark until it runs',imp:'schatten',eff:{hp:-8,mut:1},r:'You no longer know what happened. Your Ferngeist does.'}]},
 {id:'matrosen',ch:0,prop:'npc',hum:{hat:2,coat:[214,.6,.44]},title:'Arm Wrestling',txt:'The sailor has forearms like mooring ropes. Forty coins lie in front of him, an empty stool stands beside him.',c:[
  {t:'Wrestle fair',imp:'wucht',eff:{stat:'kraft',hp:-8},r:'You lose. Then you go seven more times and lose more slowly each time.'},
  {t:'Let the Ferngeist help',imp:'magnet',eff:{coin:40},r:'His arm is suddenly stuck to the table. He swears it\'s the rum.'},
  {t:'Buy him a beer',need:8,imp:'rost',eff:{coin:-8,hp:16},r:'He tells you about a ship that rusts while it sails. He was the captain.'}]},
 {id:'netz',ch:0,prop:'brunnen',title:'Something in the Basin',txt:'A postcard floats in the fish basin. It is addressed to you. The ink doesn\'t run.',c:[
  {t:'Fish it out and read it',imp:'faden',eff:{puls:30,stat:'potz'},r:'“You are reading this for the fourth time.” It\'s your handwriting.'},
  {t:'Freeze the basin',imp:'frost',eff:{mut:1},r:'Your Ferngeist lays a hand on the water. You didn\'t know it could do that. Neither did it.'},
  {t:'Take a fish and go',imp:'bluete',eff:{hp:18},r:'A good fish. You don\'t deserve it.'}]},
 {id:'leuchtturm',ch:0,prop:'laterne',title:'The Lamp Is Blinking',txt:'Short, short, long. You don\'t know Morse code. Your Ferngeist nods anyway.',c:[
  {t:'Blink back',imp:'glut',eff:{evolve:1},r:'Out at sea something answers that isn\'t a ship.'},
  {t:'Unscrew the bulb',imp:'schatten',eff:{coin:18,stat:'tempo'},r:'It keeps glowing in your pocket. A collector pays for it.'},
  {t:'Tap along to the beat',imp:'takt',eff:{maxhp:7},r:'After a while your heart taps along.'}]},
 {id:'motel',ch:1,prop:'zapf',title:'Dry Pump',txt:'The counter runs backwards. At zero, you are certain, something will have been filled up. Just not your car. You don\'t have one.',c:[
  {t:'Put your hand on the nozzle',imp:'glut',eff:{hp:-8,stat:'kraft'},r:'It isn\'t gasoline. It\'s warmer.'},
  {t:'Hold the counter still',imp:'takt',eff:{puls:60},r:'One second is yours to keep. You put it with the others.'},
  {t:'Kick the pump',imp:'wucht',eff:{coin:32},r:'Clinking. Apparently everyone before you paid.'}]},
 {id:'fossil',ch:1,prop:'fels',title:'Something Old in the Stone',txt:'There\'s an imprint in the rock. Shoulders, fists, horns. Someone here had one too, a very long time ago.',c:[
  {t:'Put your own hand in it',imp:'rost',eff:{mut:1,maxhp:4},r:'It fits. That still bothers you today.'},
  {t:'Break the stone open',imp:'wucht',eff:{relic:1,hp:-12},r:'Inside it is hollow and not empty.'},
  {t:'Plant a cactus in front of it',imp:'bluete',eff:{stat:'ausd'},r:'It grows as you watch. It must have waited a long time.'}]},
 {id:'haendlerin',ch:1,prop:'npc',hum:{hs:2,coat:[320,.6,.5],coatL:1},title:'She Sells Shadows',txt:'Shadows lie on her cloth, neatly folded. “Yours is frayed. Want to trade?”',c:[
  {t:'Trade',imp:'schatten',eff:{mut:1,hp:-6},r:'The new one is a little too big. Your Ferngeist will grow into it.'},
  {t:'Have yours mended',need:15,imp:'faden',eff:{coin:-15,hp:24},r:'Red yarn, small stitches. You stand up straighter at once.'},
  {t:'Buy a second one',need:30,imp:'spiegel',eff:{coin:-30,stat:'potz',evolve:1},r:'They walk side by side and pretend not to know each other.'}]},
 {id:'eis',ch:1,prop:'automat',title:'Ice Cream, Middle of the Desert',txt:'The machine hums. There is only one flavor. The label says “February.”',c:[
  {t:'Eat February',imp:'frost',eff:{hp:16,puls:20},r:'You are reminded of a Monday you never had.'},
  {t:'Hug the machine',imp:'magnet',eff:{stat:'reich'},r:'It doesn\'t let go right away. Neither do you.'},
  {t:'Pull the plug',imp:'glut',eff:{evolve:1},r:'It was never plugged in. It hums more quietly all the same.'}]},
 {id:'fundbuero',ch:2,prop:'npc',hum:{hs:3,coat:[196,.4,.42]},title:'Lost and Found',txt:'“Name? Ah. We have quite a few things of yours.” He puts three boxes on the counter. Each has a different date on it, all of them in the future.',c:[
  {t:'The heavy box',imp:'wucht',eff:{stat:'kraft',hp:-6},r:'Inside is a single brick with your handprint.'},
  {t:'The ticking box',imp:'takt',eff:{relic:1},r:'You sign. The signature was already there.'},
  {t:'The box that is softly singing',imp:'spiegel',eff:{mut:1},r:'You don\'t open it. Your Ferngeist has long since looked inside.'}]},
 {id:'nachtzug',ch:2,prop:'uhr',title:'Departure 24:01',txt:'A train stands at platform zero. Behind every window sits the same man reading the same newspaper.',c:[
  {t:'Knock on the window',imp:'spiegel',eff:{puls:60,hp:-6},r:'They all look up. One of them looks like you.'},
  {t:'Throw the switch',imp:'magnet',eff:{evolve:1},r:'The train departs, in a direction the station doesn\'t have.'},
  {t:'Read the newspaper',imp:'rost',eff:{stat:'potz'},r:'Your name is in the sports section. You won, three to nothing.'}]},
 {id:'garten',ch:2,prop:'pfeiler',title:'Weeds on the Pillar',txt:'Something is blooming between the tiles that needs light at midnight and gets it from somewhere.',c:[
  {t:'Give it your hand',imp:'bluete',eff:{hp:-10,mut:1,maxhp:5},r:'It only takes what it needs. And it gives something back.'},
  {t:'Rip it out',imp:'schatten',eff:{stat:'kraft'},r:'There\'s a hole underneath, and inside it is daytime.'},
  {t:'Cover it with ice',imp:'frost',eff:{hp:20},r:'It closes and waits. You lie down beside it for a while.'}]},
];
export const INTRO=['Three days ago a postcard arrived with no sender. On the front: a train station at midnight. On the back, one sentence.','“Come here. Your Ferngeist knows the way.”','A Ferngeist is what stands beside you when you are alone. Close to you it hits hardest. The further you send it, the weaker it gets, and the more exposed you are.','Yours has no shape yet. It will find one along the way, from everything that happens to you both.'];
export const CHTXT=['The train stops in Saltreach. It goes no further. The tracks do, but only into the water.','Beyond Saltreach the map ends. Someone sprinkled sand over the rest and wrote “here” next to it.','The last station. All the clocks are running, no two alike. One of them runs backwards, and that is the one you go by.'];
export const END=['The man with your face sits down on the platform and laughs quietly, as if someone had finally understood the joke.','There is a postcard in his coat pocket. On the front a train station at midnight. On the back there\'s still room for one sentence.','You take the pen.'];
export const LOSE=['The last thing you see: your Ferngeist holding out its hand to you, though it no longer has one.','Somewhere a postcard drops through a letter slot.'];
export const SHOPT='“All second-hand. Whose it was is written on it, if you hold it up to the light.”';
