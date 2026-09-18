import { Adventure, Tag, Difficulty } from './types';

export interface CatalogQuest {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  time: string;
  budget?: string;
  emoji: string;
  tags: Tag[];
  domain: string;
}

/**
 * An expansive, wide-ranging catalog of real-world micro-adventures.
 * Covers 10+ distinct domains: Urban Detective, Sonic Foley, Cinematic Director,
 * Gastronomic Alchemy, Covert Cryptography, Absurdist Theater, Kinetic Balance,
 * Social Catalysts, Philosophical Resets, and Neighborhood Flâneur.
 */
export const WIDE_QUEST_CATALOG: CatalogQuest[] = [
  // ==========================================
  // DOMAIN 1: URBAN DETECTIVE & SECRET ARCHITECTURE (Outdoors)
  // ==========================================
  {
    id: 'wide-arch-1',
    title: 'The Century-Old Masonry Search',
    description: 'Walk outside and locate the absolute oldest piece of brickwork or carved stone within 200 meters. Inspect the mortar weathering and craftsmanship closely. Twist: Capture one high-contrast black-and-white macro photo.',
    difficulty: 'Easy',
    time: '15 mins',
    budget: 'Free',
    emoji: '🧱',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-2',
    title: 'The Acoustic Archway Phenomenon',
    description: 'Track down an outdoor acoustic sweet spot—an underpass, pedestrian tunnel, or concrete stairwell where sounds echo. Test its natural reverberation with a single rhythmic finger snap. Twist: Do not speak a single word.',
    difficulty: 'Medium',
    time: '20 mins',
    budget: 'Free',
    emoji: '🏛️',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-3',
    title: 'Alphanumeric Manhole Foundry Audit',
    description: 'Inspect 3 distinct cast-iron utility covers on the sidewalk. Decode their stamped foundry cities and year marks to find which piece of metal traveled furthest to get here. Twist: Step only on dry pavement.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '🧭',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-4',
    title: 'The Architectural Era Clash',
    description: 'Find two adjacent buildings or facades built in wildly different eras or materials (e.g. vintage red brick next to modern glass/steel). Stand directly on their seam and observe the contrast.',
    difficulty: 'Easy',
    time: '15 mins',
    budget: 'Free',
    emoji: '🏙️',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-5',
    title: 'Sidewalk Keystone & Texture Rubbing',
    description: 'Grab a scrap piece of paper and pencil outdoors. Find an ornate iron gate, vintage brass plaque, or utility stamp, and make a tactile pencil rubbing.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '✏️',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-6',
    title: 'The Rainwater Route Investigation',
    description: 'Stand at an intersection and study the street grade and curb slope. Trace the exact imaginary path a drop of rain would take from where you stand down to the storm drain.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🌧️',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-7',
    title: 'The Gutter Botanical Survivor',
    description: 'Hunt down a tiny wild plant, wildflower, or patch of moss thriving impossibly inside a sidewalk crack or stone wall. Inspect its tenacity like a Victorian botanist.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🌿',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },
  {
    id: 'wide-arch-8',
    title: 'Street Name Origin Chronicle',
    description: 'Walk to the closest street sign you do not recognize the history of. Look up who or what it was named after right on the sidewalk, uncovering one historical fact.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '📜',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Urban Detective',
  },

  // ==========================================
  // DOMAIN 2: SONIC FOLEY & AUDITORY EXPLORATION (Indoors & Creative)
  // ==========================================
  {
    id: 'wide-sonic-1',
    title: '3-Track Kitchen Foley Beat',
    description: 'Use your phone voice memo to record 3 distinct textures from everyday household objects (e.g. running water, tapping a glass, sliding paper). Play them in sequence to create a micro beat.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🎧',
    tags: ['Indoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },
  {
    id: 'wide-sonic-2',
    title: 'Binaural 5-Minute Horizon',
    description: 'Sit completely motionless for 5 minutes with eyes shut. Identify and catalog the 5 most distant, quietest sounds traveling through your environment. Twist: Draw a visual soundwave in your notes.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🧘',
    tags: ['Indoors', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },
  {
    id: 'wide-sonic-3',
    title: 'Shortwave Radio From 8,000 Miles Away',
    description: 'Search online for a live streaming local radio broadcast from an unfamiliar country (e.g., Icelandic folk, Ethiopian jazz, or Tokyo late-night). Listen to 2 full tracks with eyes closed.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '📻',
    tags: ['Indoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },
  {
    id: 'wide-sonic-4',
    title: 'The Ceramic Pitch Tuning Test',
    description: 'Find a ceramic mug, a wooden spoon, and a metal key. Discover the unique musical pitch each makes when struck gently, and compose a 4-beat signature rhythmic motif.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🎶',
    tags: ['Indoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },
  {
    id: 'wide-sonic-5',
    title: 'Sci-Fi Bathroom Foley Design',
    description: 'Record a 10-second dramatic "alien spacecraft soundtrack" using strictly items found in your bathroom or kitchen (faucet drips, opening a bottle, echoing pipes).',
    difficulty: 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '🧪',
    tags: ['Indoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },
  {
    id: 'wide-sonic-6',
    title: 'The Decibel Zero Challenge',
    description: 'Complete your entire next routine task (making a drink, clearing a desk, putting on shoes) in absolute, total acoustic silence. Not a single click or floor creak allowed.',
    difficulty: 'Medium',
    time: '10 mins',
    budget: 'Free',
    emoji: '🤫',
    tags: ['Indoors', 'Chaotic', 'Quick', 'Cheap/free'],
    domain: 'Sonic Foley',
  },

  // ==========================================
  // DOMAIN 3: CINEMATIC MICRO-DIRECTOR (Creative)
  // ==========================================
  {
    id: 'wide-cinema-1',
    title: 'The 7-Second Noir Movie Trailer',
    description: 'Pick an ordinary object (like a stapler, tea bag, or keys). Set up dramatic single-directional desk lamp lighting and shoot a 6-second tense movie trailer teaser on your phone.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🎬',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Cinematic Director',
  },
  {
    id: 'wide-cinema-2',
    title: 'Wes Anderson Symmetrical Portal',
    description: 'Find a doorway, bookshelf, or window. Frame a dead-center, pastel-styled visual photograph with meticulous symmetry worthy of a Wes Anderson frame.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🖼️',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Cinematic Director',
  },
  {
    id: 'wide-cinema-3',
    title: 'Macro Alien Planet Expedition',
    description: 'Switch your phone camera to maximum macro or zoom. Find 3 household surfaces (citrus rind, carpet weave, soap foam) that look like uncharted extraterrestrial planets.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '🪐',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Cinematic Director',
  },
  {
    id: 'wide-cinema-4',
    title: 'Dramatic Slow-Motion Physics Drop',
    description: 'Film an ice cube or tea bag falling into liquid at slow-motion (120/240 fps) with cinematic operatic lighting. Watch the fluid turbulence replay.',
    difficulty: 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '🌊',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Cinematic Director',
  },
  {
    id: 'wide-cinema-5',
    title: 'Flashlight Silhouette Shadow Play',
    description: 'Project sharp shadows against a blank wall using a phone flashlight and your hands. Act out a suspenseful 3-act micro thriller in under 30 seconds.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '💡',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Cinematic Director',
  },

  // ==========================================
  // DOMAIN 4: GASTRONOMIC ALCHEMY & FLAVOR (Food)
  // ==========================================
  {
    id: 'wide-food-1',
    title: 'The 3-Ingredient Pantry Emulsion',
    description: 'Raid your pantry and combine exactly 3 random condiments or spices into a brand-new dipping sauce. Taste test it like a pretentious Michelin-star critic and give it a culinary name.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🧑‍🍳',
    tags: ['Food', 'Indoors', 'Creative', 'Quick'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-2',
    title: 'Extreme Hot & Cold Sensory Contrast',
    description: 'Pair something steaming hot (fresh tea, warm toast, melted cheese) with something ice cold (ice cream, chilled berry) in a single sensory bite. Observe the flavor transition.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🔥',
    tags: ['Food', 'Indoors', 'Quick'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-3',
    title: 'Blindfold Spice Aroma Gauntlet',
    description: 'Close your eyes and blindly pull 4 spice jars from your kitchen rack. Identify each strictly through aroma and texture without reading the label.',
    difficulty: 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '👃',
    tags: ['Food', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-4',
    title: 'Architectural Gourmet Cracker Tower',
    description: 'Construct the tallest, most architecturally ambitious edible snack tower possible using only crackers, cheese, spreads, or fruit. Plate it with tweezers-like precision.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🥪',
    tags: ['Food', 'Indoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-5',
    title: 'The Bodega Foreign Label Hunt',
    description: 'Walk to the nearest local corner shop or grocer and purchase a snack whose packaging is in a script or language you cannot read. Eat it on the first outdoor bench you spot.',
    difficulty: 'Medium',
    time: '20 mins',
    budget: '$3 - $5',
    emoji: '👽',
    tags: ['Food', 'Outdoors', 'Quick'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-6',
    title: 'The Signature Mood Mocktail',
    description: 'Brew or mix a chilled beverage using juice, tea, or soda, garnished with a bruised herb or citrus peel. Name the drink after your current exact emotional headspace.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '🧃',
    tags: ['Food', 'Indoors', 'Creative', 'Quick'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-7',
    title: 'Single-Origin Water Sommelier Flight',
    description: 'Pour 3 glasses of water: one ice-cold with lemon, one room-temperature with a grain of salt, and one warm. Sip each like a fine wine and compare the textural mouthfeel.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '💧',
    tags: ['Food', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Gastronomy',
  },
  {
    id: 'wide-food-8',
    title: 'Barista Off-Menu Secret Order',
    description: 'Walk to a nearby beverage stand or cafe and tell the barista: "Make me whatever drink you secretly love most when off duty." Accept whatever they brew.',
    difficulty: 'Medium',
    time: '20 mins',
    budget: '$4 - $5',
    emoji: '☕',
    tags: ['Food', 'Outdoors', 'Social', 'Quick'],
    domain: 'Gastronomy',
  },

  // ==========================================
  // DOMAIN 5: COVERT CRYPTOGRAPHY & AGENT MISSIONS (Outdoors & Social)
  // ==========================================
  {
    id: 'wide-covert-1',
    title: 'The Dead-Drop Origami Transmission',
    description: 'Write a mysterious, deeply encouraging handwritten quote on paper. Fold it into a geometric origami shape and tuck it discreetly into a public library book or park bench.',
    difficulty: 'Chaotic',
    time: '15 mins',
    budget: 'Free',
    emoji: '🕵️',
    tags: ['Outdoors', 'Social', 'Chaotic', 'Quick', 'Cheap/free'],
    domain: 'Covert Agent',
  },
  {
    id: 'wide-covert-2',
    title: 'The Shadow Patrol Infiltration',
    description: 'Walk a 3-block route outdoors adhering strictly to the "Shadow Patrol" rule: you may only step where building or tree shadows fall on the pavement whenever humanly possible.',
    difficulty: 'Chaotic',
    time: '15 mins',
    budget: 'Free',
    emoji: '🕶️',
    tags: ['Outdoors', 'Chaotic', 'Quick', 'Cheap/free'],
    domain: 'Covert Agent',
  },
  {
    id: 'wide-covert-3',
    title: 'License Plate Acronym Cipher',
    description: 'Inspect the next 3 vehicle license plates you see. Treat their letters as an anagram acronym for a top-secret international covert agency and deduce what they investigate.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🚗',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Covert Agent',
  },
  {
    id: 'wide-covert-4',
    title: 'The Undercover Deadpan Exchange',
    description: 'Pick an outdoor lamppost or blue mailbox. Approach it with serious gravity, glance subtly both directions like a covert operative, tap it twice, and briskly walk away.',
    difficulty: 'Chaotic',
    time: '10 mins',
    budget: 'Free',
    emoji: '📁',
    tags: ['Outdoors', 'Chaotic', 'Quick', 'Cheap/free'],
    domain: 'Covert Agent',
  },

  // ==========================================
  // DOMAIN 6: ABSURDIST THEATER & MICRO-FICTION (Creative & Chaotic)
  // ==========================================
  {
    id: 'wide-theater-1',
    title: 'The Shakespearean Kettle Soliloquy',
    description: 'Stand before an ordinary household appliance or houseplant and deliver a passionate, theatrical 60-second Shakespearean monologue explaining why you love or resent it.',
    difficulty: 'Chaotic',
    time: '10 mins',
    budget: 'Free',
    emoji: '🎭',
    tags: ['Creative', 'Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Absurdist Theater',
  },
  {
    id: 'wide-theater-2',
    title: 'Heroic Obituary of a Spent Battery',
    description: 'Pick up a dead battery, stubby pencil, or empty bottle. Write a moving, tragic 4-sentence hero eulogy commemorating its life of tireless service.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '📜',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Absurdist Theater',
  },
  {
    id: 'wide-theater-3',
    title: 'Inanimate Object Press Conference',
    description: 'Select an object on your desk (a pen or staple remover) and interview it as if it were an eccentric French philosopher who just won an award. Answer out loud in its voice.',
    difficulty: 'Chaotic',
    time: '10 mins',
    budget: 'Free',
    emoji: '🎙️',
    tags: ['Creative', 'Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Absurdist Theater',
  },
  {
    id: 'wide-theater-4',
    title: 'The 50-Word Lipogram Challenge',
    description: 'Write a gripping 50-word mystery micro-story without using the letter "E" even a single time. Check your text rigorously before certifying it.',
    difficulty: 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '✍️',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Absurdist Theater',
  },
  {
    id: 'wide-theater-5',
    title: 'Olympic Chore Play-by-Play',
    description: 'Narrate your next mundane task (making coffee, tying shoes, washing hands) out loud in the dramatic, breathless voice of an Olympic sports commentator.',
    difficulty: 'Chaotic',
    time: '8 mins',
    budget: 'Free',
    emoji: '🏆',
    tags: ['Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Absurdist Theater',
  },

  // ==========================================
  // DOMAIN 7: KINETIC BALANCE & PHYSICAL MICRO-FEATS (Chaotic / Quick)
  // ==========================================
  {
    id: 'wide-kinetic-1',
    title: 'The Impossible Gravity Cairn',
    description: 'Find 3 completely asymmetrical household objects (e.g. mug, lemon, book, or stone) and balance them vertically into a freestanding tower for 10 full seconds.',
    difficulty: 'Chaotic',
    time: '10 mins',
    budget: 'Free',
    emoji: '🤸',
    tags: ['Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Kinetic Balance',
  },
  {
    id: 'wide-kinetic-2',
    title: 'Floor-Is-Lava Living Room Grand Prix',
    description: 'Traverse from one corner of your room to the other stepping strictly on rugs, cushions, and stools. Your bare feet may never touch the bare floor once.',
    difficulty: 'Chaotic',
    time: '10 mins',
    budget: 'Free',
    emoji: '🌋',
    tags: ['Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Kinetic Balance',
  },
  {
    id: 'wide-kinetic-3',
    title: 'Non-Dominant Hand Dexterity Sprint',
    description: 'Spend the next 15 minutes performing all phone tapping, glass drinking, and door opening strictly using your non-dominant hand. Observe your brain rewiring.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '✋',
    tags: ['Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Kinetic Balance',
  },
  {
    id: 'wide-kinetic-4',
    title: 'The Silent Ninja Footwork Trial',
    description: 'Walk across your entire living space or hallway in absolute stealth. Not a single floorboard squeak, sock rustle, or hinge creak allowed.',
    difficulty: 'Medium',
    time: '8 mins',
    budget: 'Free',
    emoji: '🥷',
    tags: ['Chaotic', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Kinetic Balance',
  },
  {
    id: 'wide-kinetic-5',
    title: 'The 45-Second Ruler Fingertip Balance',
    description: 'Balance a ruler, pencil, or broom upright on the tip of your index finger for 45 continuous seconds without allowing it to tip over.',
    difficulty: 'Easy',
    time: '8 mins',
    budget: 'Free',
    emoji: '🎯',
    tags: ['Indoors', 'Quick', 'Cheap/free'],
    domain: 'Kinetic Balance',
  },

  // ==========================================
  // DOMAIN 8: SOCIAL CATALYSTS & UNEXPECTED KINDNESS (Social)
  // ==========================================
  {
    id: 'wide-social-1',
    title: 'The Unsung Mentor Tribute Voice Note',
    description: 'Send a 30-second spontaneous voice note to an old friend, teacher, or colleague thanking them for a specific piece of wisdom they gave you years ago. No small talk, just pure gratitude.',
    difficulty: 'Easy',
    time: '5 mins',
    budget: 'Free',
    emoji: '🎙️',
    tags: ['Social', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Social Catalyst',
  },
  {
    id: 'wide-social-2',
    title: 'Unhinged Group Chat Dilemma',
    description: 'Post an absurd moral dilemma (e.g. "Would you rather fight 1 horse-sized duck or 100 duck-sized horses?") into your primary group chat and demand an immediate unanimous vote.',
    difficulty: 'Easy',
    time: '5 mins',
    budget: 'Free',
    emoji: '💬',
    tags: ['Social', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Social Catalyst',
  },
  {
    id: 'wide-social-3',
    title: 'The Anonymous Uplifting Sticky Note',
    description: 'Write an inspiring, mysterious note on a paper scrap and tuck it under a keyboard, on a mirror, or on a public bench for someone to discover hours later.',
    difficulty: 'Easy',
    time: '5 mins',
    budget: 'Free',
    emoji: '💌',
    tags: ['Social', 'Quick', 'Cheap/free'],
    domain: 'Social Catalyst',
  },
  {
    id: 'wide-social-4',
    title: 'The Passerby Favorite Song Inquiry',
    description: 'Ask a friendly barista, clerk, or passerby: "What is your all-time favorite song right now?" Put in your headphones and listen to it right then and there.',
    difficulty: 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '🎵',
    tags: ['Social', 'Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Social Catalyst',
  },
  {
    id: 'wide-social-5',
    title: 'Childhood Photo Nostalgia Ping',
    description: 'Find a hilarious or sweet childhood photo on your phone and text it to a family member or lifelong friend with zero explanation or caption.',
    difficulty: 'Easy',
    time: '5 mins',
    budget: 'Free',
    emoji: '🧸',
    tags: ['Social', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Social Catalyst',
  },

  // ==========================================
  // DOMAIN 9: PHILOSOPHICAL & SENSORY RESETS (Mindfulness)
  // ==========================================
  {
    id: 'wide-mind-1',
    title: 'The Alien Anthropologist Protocol',
    description: 'Look around your room as if you were an extraterrestrial scientist studying Earth. Why do humans hoard these specific items? Write down 3 speculative findings.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🛸',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Mindfulness',
  },
  {
    id: 'wide-mind-2',
    title: 'The 100-Paced Breath Synchronizer',
    description: 'Walk exactly 100 deliberate slow paces outdoors or down a hall, syncing every 4 steps to an inhalation and 4 steps to an exhalation. Clear your mental slate.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🫁',
    tags: ['Quick', 'Cheap/free'],
    domain: 'Mindfulness',
  },
  {
    id: 'wide-mind-3',
    title: 'Cloud Topography & Drift Mapping',
    description: 'Put your phone away, sit by a window or outdoor ledge, and spend 8 uninterrupted minutes tracking the shifting geometry of clouds or wind in tree branches.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '☁️',
    tags: ['Quick', 'Cheap/free'],
    domain: 'Mindfulness',
  },
  {
    id: 'wide-mind-4',
    title: 'Forgotten Drawer Relic Excavation',
    description: 'Dig to the absolute deepest layer of your junk drawer or storage box. Pull out the oldest forgotten relic and write down its origin story in your life.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '🗝️',
    tags: ['Indoors', 'Quick', 'Cheap/free'],
    domain: 'Mindfulness',
  },
  {
    id: 'wide-mind-5',
    title: 'The Living Room Museum Exhibit',
    description: 'Choose a mundane object (like a fork or key). Place it on a clean pedestal table with an index card giving it an ancient origin story from the year 3040.',
    difficulty: 'Easy',
    time: '10 mins',
    budget: 'Free',
    emoji: '🏛️',
    tags: ['Creative', 'Indoors', 'Quick', 'Cheap/free'],
    domain: 'Mindfulness',
  },

  // ==========================================
  // DOMAIN 10: NEIGHBORHOOD FLÂNEUR & DRIFT (Outdoors & Chaotic)
  // ==========================================
  {
    id: 'wide-drift-1',
    title: 'The Coin-Toss Intersection Maze',
    description: 'Flip a coin at the next 4 street corners: Heads = turn right, Tails = turn left. Walk to wherever fate deposits you and photograph the strangest detail there.',
    difficulty: 'Chaotic',
    time: '20 mins',
    budget: 'Free',
    emoji: '🪙',
    tags: ['Outdoors', 'Chaotic', 'Quick', 'Cheap/free'],
    domain: 'Neighborhood Drift',
  },
  {
    id: 'wide-drift-2',
    title: 'Monochrome Color Pursuit',
    description: 'Pick one specific vibrant color (e.g. cobalt blue, mustard yellow, or emerald green). Walk outside until you have spotted 5 distinct items of that exact shade.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🎨',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Neighborhood Drift',
  },
  {
    id: 'wide-drift-3',
    title: 'The Left-Turn Only Labyrinth',
    description: 'Take strictly left turns at the next 5 street intersections. Stand on the final corner and discover what hidden perspective on your neighborhood you just uncovered.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🧭',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Neighborhood Drift',
  },
  {
    id: 'wide-drift-4',
    title: 'The 100-Stride Mystery Stop',
    description: 'Walk exactly 100 long strides in a direction you never normally take. Stop immediately and inspect the closest object within arm’s reach like an investigator.',
    difficulty: 'Easy',
    time: '12 mins',
    budget: 'Free',
    emoji: '🚶',
    tags: ['Outdoors', 'Quick', 'Cheap/free'],
    domain: 'Neighborhood Drift',
  },
  {
    id: 'wide-drift-5',
    title: 'Street Sign Typographic Safari',
    description: 'Hunt down 3 distinct typographic fonts on vintage storefront signs, hand-painted murals, or utility stamps within walking distance. Critique their design.',
    difficulty: 'Medium',
    time: '15 mins',
    budget: 'Free',
    emoji: '🔤',
    tags: ['Outdoors', 'Creative', 'Quick', 'Cheap/free'],
    domain: 'Neighborhood Drift',
  },
];

/**
 * Normalizes title for robust fuzzy checking
 */
export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

/**
 * Checks if a title is already in the seen list
 */
export function isTitleSeen(title: string, seenTitles: string[]): boolean {
  const normTitle = normalizeTitle(title);
  if (!normTitle) return false;

  return seenTitles.some(seen => {
    const normSeen = normalizeTitle(seen);
    if (!normSeen) return false;
    return normTitle === normSeen || normTitle.includes(normSeen) || normSeen.includes(normTitle);
  });
}

// ==========================================
// INFINITE PROCEDURAL COMBINATORIAL SYNTHESIS
// When all curated catalog items are exhausted, dynamically combine actions,
// subjects, locations, and twists to create an infinite supply of novel quests.
// ==========================================
const SYNTHESIS_VERBS = [
  'Infiltrate',
  'Decipher',
  'Orchestrate',
  'Chronicle',
  'Excavate',
  'Direct',
  'Compose',
  'Investigate',
  'Transcribe',
  'Navigate',
  'Audit',
  'Sample',
  'Balance',
  'Catalog',
];

const SYNTHESIS_SUBJECTS_INDOORS = [
  'the acoustic resonance of 3 ceramic kitchen containers',
  'a suspenseful 7-second macro film starring an ordinary office supply',
  'a signature 3-ingredient flavor emulsion using kitchen condiments',
  'an architectural freestanding balance tower made of 3 uneven objects',
  'a passionate 60-second theatrical soliloquy addressed to a houseplant',
  'an extraterrestrial archaeological field report on your own living space',
  'a 50-word mystery narrative composed without using the letter E',
  'a tactile soundscape beat sequenced from everyday household textures',
  'the oldest forgotten heirloom or tool hidden at the bottom of a storage drawer',
];

const SYNTHESIS_SUBJECTS_OUTDOORS = [
  'the oldest stamped masonry or iron foundry mark in a 200-meter radius',
  'a street corner navigation route decided strictly by 4 coin flips',
  'an acoustic sweet spot under a concrete overpass or pedestrian arch',
  '5 distinct objects sharing an ultra-vibrant single monochrome color',
  'the drainage gradient path rainwater takes along your neighborhood street',
  'an undercover origami bookmark tucked discreetly into a public book',
  '3 contrasting typographic styles on vintage signs and exterior plaques',
  'the furthest audible sound frequency detected after 3 minutes of motionless listening',
];

const SYNTHESIS_TWISTS = [
  'Twist: Capture exactly one high-contrast photo of your finished mission.',
  'Twist: Complete this entire action in total silence without saying a word.',
  'Twist: Execute this under a strict 7-minute mental countdown timer.',
  'Twist: Narrate your steps internally like a 1940s noir private investigator.',
  'Twist: Soundtrack your mission with an ambient cinematic score in headphones.',
  'Twist: Document your final reaction in a 1-sentence field note.',
  'Twist: Perform your primary physical actions strictly with your non-dominant hand.',
];

const CODENAME_PREFIXES = ['Operation', 'Project', 'The', 'Directive', 'Protocol'];
const CODENAME_ADJECTIVES = [
  'Velvet',
  'Obsidian',
  'Cobalt',
  'Quantum',
  'Midnight',
  'Solar',
  'Phantom',
  'Amber',
  'Clockwork',
  'Whispering',
  'Kinetic',
  'Emerald',
  'Monochrome',
];
const CODENAME_NOUNS = [
  'Cipher',
  'Cartographer',
  'Horizon',
  'Expedition',
  'Chronicle',
  'Symphony',
  'Soliloquy',
  'Labyrinth',
  'Matrix',
  'Foley',
  'Audit',
  'Drift',
];

/**
 * Procedurally generates a guaranteed fresh, non-repeating, and deeply wide-ranging adventure
 */
export function generateProceduralAdventure(
  filters: Tag[] = [],
  seenTitles: string[] = [],
  userVibe?: string
): Adventure {
  const seenSet = new Set(seenTitles.map(normalizeTitle));
  const has = (tag: Tag) => filters.includes(tag);

  // 1. FILTER WIDE CATALOG ACCORDING TO USER CONSTRAINTS
  const compatibleCatalog = WIDE_QUEST_CATALOG.filter(quest => {
    // Hard constraint exclusions
    if (has('Indoors') && quest.tags.includes('Outdoors')) return false;
    if (has('Outdoors') && quest.tags.includes('Indoors')) return false;

    // Filter matching
    if (filters.length > 0) {
      // Must match at least all specified filters (or be compatible)
      const matchesAll = filters.every(f => quest.tags.includes(f));
      if (!matchesAll) return false;
    }

    // Must NOT have been seen yet
    return !isTitleSeen(quest.title, seenTitles);
  });

  // If there are fresh, unseen catalog items matching the requested criteria, pick one!
  if (compatibleCatalog.length > 0) {
    const chosen = compatibleCatalog[Math.floor(Math.random() * compatibleCatalog.length)];
    return {
      id: `quest-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: chosen.title,
      description: userVibe ? `${chosen.description} (Inspired by: "${userVibe}")` : chosen.description,
      difficulty: chosen.difficulty,
      time: chosen.time,
      budget: chosen.budget,
      emoji: chosen.emoji,
      tags: Array.from(new Set([...chosen.tags, ...filters])),
      isAiGenerated: true,
      customPrompt: userVibe,
    };
  }

  // 2. If exact filter match catalog was exhausted, relax non-conflicting filters to find unseen items
  const relaxedCatalog = WIDE_QUEST_CATALOG.filter(quest => {
    if (has('Indoors') && quest.tags.includes('Outdoors')) return false;
    if (has('Outdoors') && quest.tags.includes('Indoors')) return false;
    return !isTitleSeen(quest.title, seenTitles);
  });

  if (relaxedCatalog.length > 0) {
    // Score by number of matching tags
    const scored = relaxedCatalog.map(q => {
      let score = 0;
      for (const f of filters) {
        if (q.tags.includes(f)) score += 3;
      }
      return { q, score };
    });
    scored.sort((a, b) => b.score - a.score);
    const topScored = scored.filter(s => s.score === scored[0].score).map(s => s.q);
    const chosen = topScored[Math.floor(Math.random() * topScored.length)];

    return {
      id: `quest-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: chosen.title,
      description: userVibe ? `${chosen.description} (Inspired by: "${userVibe}")` : chosen.description,
      difficulty: chosen.difficulty,
      time: chosen.time,
      budget: chosen.budget,
      emoji: chosen.emoji,
      tags: Array.from(new Set([...chosen.tags, ...filters])),
      isAiGenerated: true,
      customPrompt: userVibe,
    };
  }

  // 3. INFINITE COMBINATORIAL SYNTHESIZER
  // If literally every single catalog quest was seen, dynamically synthesize a brand new one
  for (let attempt = 0; attempt < 50; attempt++) {
    const prefix = CODENAME_PREFIXES[Math.floor(Math.random() * CODENAME_PREFIXES.length)];
    const adj = CODENAME_ADJECTIVES[Math.floor(Math.random() * CODENAME_ADJECTIVES.length)];
    const noun = CODENAME_NOUNS[Math.floor(Math.random() * CODENAME_NOUNS.length)];
    const generatedTitle = `${prefix} ${adj} ${noun}`;

    if (!isTitleSeen(generatedTitle, seenTitles)) {
      const verb = SYNTHESIS_VERBS[Math.floor(Math.random() * SYNTHESIS_VERBS.length)];
      const subjectPool = has('Outdoors') ? SYNTHESIS_SUBJECTS_OUTDOORS : SYNTHESIS_SUBJECTS_INDOORS;
      const subject = subjectPool[Math.floor(Math.random() * subjectPool.length)];
      const twist = SYNTHESIS_TWISTS[Math.floor(Math.random() * SYNTHESIS_TWISTS.length)];

      const emojis = ['🧭', '✨', '⚡', '🕵️', '🎧', '🎨', '🧑‍🍳', '🧱', '🏛️'];
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];

      const desc = `${verb} ${subject}. ${twist}${userVibe ? ` (Vibe: "${userVibe}").` : ''}`;

      return {
        id: `fresh-quest-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        title: generatedTitle,
        description: desc,
        difficulty: has('Chaotic') ? 'Chaotic' : 'Medium',
        time: has('Quick') ? '10 mins' : '15 mins',
        budget: has('Food') ? '$3' : 'Free',
        emoji,
        tags: filters.length > 0 ? filters : ['Quick', 'Cheap/free'],
        isAiGenerated: true,
        customPrompt: userVibe,
      };
    }
  }

  // Ultra fallback with random timestamp
  const code = Math.floor(100 + Math.random() * 900);
  return {
    id: `fresh-quest-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    title: `Operation Curiosity #${code}`,
    description: `Step outside of your comfort zone. Find the single most visually unexpected texture or contrast in your immediate surroundings and document it. ${SYNTHESIS_TWISTS[0]}`,
    difficulty: has('Chaotic') ? 'Chaotic' : 'Medium',
    time: '12 mins',
    budget: 'Free',
    emoji: '✨',
    tags: filters.length > 0 ? filters : ['Quick', 'Cheap/free'],
    isAiGenerated: true,
    customPrompt: userVibe,
  };
}
