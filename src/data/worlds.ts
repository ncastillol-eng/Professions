import { GrammarRole, WorldId } from '../types/game';

export interface WorldConfig {
  id: WorldId;
  name: string;
  subtitle: string;
  cognitiveLevel: string;
  description: string;
  accentHex: string;
  softHex: string;
  borderHex: string;
  cardBackPattern: 'city' | 'house' | 'map' | 'home' | 'lab' | 'connect' | 'factory' | 'mystery';
  targetStructures: string[];
  speakingQuestion: string;
  speakingModelAnswers: string[];
  speakingWordBank: string[];
}

export const WORLDS: WorldConfig[] = [
  {
    id: 1,
    name: 'Career City',
    subtitle: 'Jobs & Occupations',
    cognitiveLevel: 'Level 1–2 · Recognition & Tools',
    description: 'Help citizens recover their professions, work tools, and daily actions.',
    accentHex: '#83C9F4',
    softHex: '#EEF7FE',
    borderHex: '#B6DFFA',
    cardBackPattern: 'city',
    targetStructures: [
      'She is a nurse.',
      'He is a teacher.',
      'A chef cooks food.',
    ],
    speakingQuestion: 'What does your mother, father, or a neighbor do?',
    speakingModelAnswers: [
      'My mother is a teacher. She teaches students.',
      'My father is a mechanic. He fixes cars.',
      'A doctor helps sick people at a hospital.',
    ],
    speakingWordBank: ['My mother', 'My father', 'is a', 'doctor', 'teacher', 'chef', 'helps', 'works'],
  },
  {
    id: 2,
    name: 'Family House',
    subtitle: 'Family Members & Possessives',
    cognitiveLevel: 'Level 3 · Vocabulary & Pronouns',
    description: 'Meet the family tree and rebuild the family photo album with He, She, and They.',
    accentHex: '#FFD0B5',
    softHex: '#FFF3EC',
    borderHex: '#F9C3A3',
    cardBackPattern: 'house',
    targetStructures: [
      'This is my mother.',
      'He is my brother.',
      'Her name is Emma.',
      'His name is Oliver.',
      'They are my parents.',
    ],
    speakingQuestion: 'Who is in your family? Introduce two people.',
    speakingModelAnswers: [
      'This is my mother. Her name is Ana.',
      'He is my brother. His name is Mateo.',
      'They are my parents. I love my family.',
    ],
    speakingWordBank: ['This is', 'my mother', 'my brother', 'Her name is', 'His name is', 'They are'],
  },
  {
    id: 3,
    name: 'Downtown Adventure',
    subtitle: 'Places in the City',
    cognitiveLevel: 'Level 4 · Semantic Association',
    description: 'Explore city buildings and guide neighbors to the places where they work or visit.',
    accentHex: '#FFE18A',
    softHex: '#FFF9E6',
    borderHex: '#F7D46E',
    cardBackPattern: 'map',
    targetStructures: [
      'I go to the supermarket.',
      'She works at a hospital.',
      'He is at the library.',
      'There is a park in my city.',
    ],
    speakingQuestion: 'What places are near your house, and where do you go on weekends?',
    speakingModelAnswers: [
      'There is a park and a bakery near my house.',
      'I go to the library to read books.',
      'My aunt works at a hospital.',
    ],
    speakingWordBank: ['There is a', 'near my house', 'I go to the', 'park', 'bakery', 'supermarket', 'library'],
  },
  {
    id: 4,
    name: 'Home Explorer',
    subtitle: 'Household Objects & Rooms',
    cognitiveLevel: 'Level 4–5 · Spatial & Functional',
    description: 'Match objects to rooms and decorate a cozy house using prepositions of place.',
    accentHex: '#A8E6CF',
    softHex: '#ECFBF5',
    borderHex: '#8EDBBF',
    cardBackPattern: 'home',
    targetStructures: [
      'There is a bed in the bedroom.',
      'There are two chairs in the kitchen.',
      'The lamp is next to the bed.',
      'The mirror is in the bathroom.',
    ],
    speakingQuestion: 'What is in your bedroom or kitchen?',
    speakingModelAnswers: [
      'There is a bed and a wardrobe in my bedroom.',
      'The lamp is next to the bed.',
      'There is a fridge and a stove in the kitchen.',
    ],
    speakingWordBank: ['There is a', 'There are', 'in my bedroom', 'in the kitchen', 'next to', 'bed', 'lamp'],
  },
  {
    id: 5,
    name: 'Character Lab',
    subtitle: 'Physical Appearance',
    cognitiveLevel: 'Level 5 · Phrase Comprehension',
    description: 'Distinguish is, has, and wears to create custom characters from written clues.',
    accentHex: '#C7B9F5',
    softHex: '#F4F1FE',
    borderHex: '#B6A3F1',
    cardBackPattern: 'lab',
    targetStructures: [
      'He is tall.',
      'She is short.',
      'He has brown eyes.',
      'She has curly hair.',
      'He wears glasses.',
    ],
    speakingQuestion: 'What does your best friend look like?',
    speakingModelAnswers: [
      'My best friend is tall and young.',
      'She has long curly hair and brown eyes.',
      'He has short hair and wears glasses.',
    ],
    speakingWordBank: ['My friend is', 'tall', 'short', 'has', 'curly hair', 'brown eyes', 'wears glasses'],
  },
  {
    id: 6,
    name: 'Connection Master',
    subtitle: 'Subject + Verb + Complement',
    cognitiveLevel: 'Level 6 · Grammar Structure',
    description: 'Connect color-coded subjects, verbs, and complements before scaffolding fades away.',
    accentHex: '#83C9F4',
    softHex: '#EEF7FE',
    borderHex: '#A6D7F6',
    cardBackPattern: 'connect',
    targetStructures: [
      'A doctor works at a hospital.',
      'My mother cooks in the kitchen.',
      'My brother has short hair.',
      'A teacher works at a school.',
    ],
    speakingQuestion: 'Say two full sentences about a person, what they do, or where they work.',
    speakingModelAnswers: [
      'A doctor works at a hospital and helps sick people.',
      'My sister has long hair and reads at the library.',
      'A chef cooks delicious food in a restaurant.',
    ],
    speakingWordBank: ['A doctor', 'My mother', 'works at', 'cooks', 'has', 'at a school', 'in the kitchen'],
  },
  {
    id: 7,
    name: 'Sentence Factory',
    subtitle: 'Autonomous Sentence Builder',
    cognitiveLevel: 'Level 7 · Sentence Construction',
    description: 'Drag, tap, or arrange word tiles into accurate English sentences from 3 to 8 words.',
    accentHex: '#FFD0B5',
    softHex: '#FFF5EE',
    borderHex: '#F9C19E',
    cardBackPattern: 'factory',
    targetStructures: [
      'She is a doctor.',
      'He works at a hospital.',
      'My sister has long hair.',
      'There is a fridge in the kitchen.',
    ],
    speakingQuestion: 'Describe a character you invented using three complete English sentences.',
    speakingModelAnswers: [
      'Her name is Sofia. She is a pilot. She has brown eyes.',
      'My brother is tall. He wears glasses. He works at a bank.',
    ],
    speakingWordBank: ['Her name is', 'She is a', 'He works at', 'There is a', 'has', 'wears'],
  },
  {
    id: 8,
    name: 'The Final Boss',
    subtitle: 'The Missing Person Mystery',
    cognitiveLevel: 'Level 8 · Contextual Production',
    description: 'Use every skill from English World to track clues, identify the citizen, and solve the mystery.',
    accentHex: '#FFE18A',
    softHex: '#FFFBEB',
    borderHex: '#F5CD5D',
    cardBackPattern: 'mystery',
    targetStructures: [
      'Her name is Emma.',
      'She is a nurse.',
      'She works at a hospital.',
      'She has long brown hair.',
      'She lives with her sister.',
      'There is a sofa in her living room.',
    ],
    speakingQuestion: 'Present the final case summary aloud in English to close the mystery!',
    speakingModelAnswers: [
      'Her name is Emma. She is a nurse. She works at a hospital. She has long hair and lives with her sister.',
    ],
    speakingWordBank: ['Her name is Emma', 'She is a nurse', 'works at a hospital', 'has long hair', 'lives with her sister'],
  },
];

// World 1 Mini Mission Questions
export interface FillSentenceItem {
  id: string;
  promptBefore: string;
  promptAfter: string;
  answer: string;
  options: string[];
  translation: string;
  grammarCategory: string;
  iconKey: string;
}

export const WORLD1_SENTENCES: FillSentenceItem[] = [
  {
    id: 'w1_s1',
    promptBefore: 'She is a',
    promptAfter: '.',
    answer: 'nurse',
    options: ['nurse', 'hospital', 'bakery'],
    translation: 'Ella es enfermera.',
    grammarCategory: 'Articles & Jobs (is a + job)',
    iconKey: 'nurse',
  },
  {
    id: 'w1_s2',
    promptBefore: 'He is a',
    promptAfter: '.',
    answer: 'teacher',
    options: ['teacher', 'school', 'stove'],
    translation: 'Él es profesor.',
    grammarCategory: 'Articles & Jobs (is a + job)',
    iconKey: 'teacher',
  },
  {
    id: 'w1_s3',
    promptBefore: 'A chef',
    promptAfter: 'food.',
    answer: 'cooks',
    options: ['cooks', 'flies', 'drives'],
    translation: 'Un chef cocina comida.',
    grammarCategory: 'Present Simple 3rd Person (-s)',
    iconKey: 'chef',
  },
  {
    id: 'w1_s4',
    promptBefore: 'A firefighter puts out',
    promptAfter: '.',
    answer: 'fires',
    options: ['fires', 'books', 'bread'],
    translation: 'Un bombero apaga incendios.',
    grammarCategory: 'Action Verbs & Objects',
    iconKey: 'firefighter',
  },
];

// World 2 Family Tree & Album
export interface FamilyNode {
  id: string;
  relation: string;
  name: string;
  pronoun: 'He' | 'She' | 'They';
  possessive: 'His' | 'Her' | 'Their';
  sentence: string;
  generation: 'grandparents' | 'parents' | 'kids';
  iconKey: string;
}

export const FAMILY_NODES: FamilyNode[] = [
  {
    id: 'fn_grandmother',
    relation: 'Grandmother',
    name: 'Elena',
    pronoun: 'She',
    possessive: 'Her',
    sentence: 'This is my grandmother. Her name is Elena.',
    generation: 'grandparents',
    iconKey: 'grandmother',
  },
  {
    id: 'fn_grandfather',
    relation: 'Grandfather',
    name: 'Arthur',
    pronoun: 'He',
    possessive: 'His',
    sentence: 'This is my grandfather. His name is Arthur.',
    generation: 'grandparents',
    iconKey: 'grandfather',
  },
  {
    id: 'fn_mother',
    relation: 'Mother',
    name: 'Clara',
    pronoun: 'She',
    possessive: 'Her',
    sentence: 'This is my mother. Her name is Clara.',
    generation: 'parents',
    iconKey: 'mother',
  },
  {
    id: 'fn_father',
    relation: 'Father',
    name: 'David',
    pronoun: 'He',
    possessive: 'His',
    sentence: 'This is my father. His name is David.',
    generation: 'parents',
    iconKey: 'father',
  },
  {
    id: 'fn_aunt',
    relation: 'Aunt',
    name: 'Sofia',
    pronoun: 'She',
    possessive: 'Her',
    sentence: 'She is my aunt. Her name is Sofia.',
    generation: 'parents',
    iconKey: 'aunt',
  },
  {
    id: 'fn_uncle',
    relation: 'Uncle',
    name: 'Lucas',
    pronoun: 'He',
    possessive: 'His',
    sentence: 'He is my uncle. His name is Lucas.',
    generation: 'parents',
    iconKey: 'uncle',
  },
  {
    id: 'fn_sister',
    relation: 'Sister',
    name: 'Emma',
    pronoun: 'She',
    possessive: 'Her',
    sentence: 'She is my sister. Her name is Emma.',
    generation: 'kids',
    iconKey: 'sister',
  },
  {
    id: 'fn_brother',
    relation: 'Brother',
    name: 'Oliver',
    pronoun: 'He',
    possessive: 'His',
    sentence: 'He is my brother. His name is Oliver.',
    generation: 'kids',
    iconKey: 'brother',
  },
];

export const WORLD2_ALBUM_TASKS: FillSentenceItem[] = [
  {
    id: 'w2_a1',
    promptBefore: 'This is my mother.',
    promptAfter: 'name is Clara.',
    answer: 'Her',
    options: ['Her', 'His', 'They'],
    translation: 'Esta es mi madre. Su nombre es Clara.',
    grammarCategory: 'Possessives (Her vs His)',
    iconKey: 'mother',
  },
  {
    id: 'w2_a2',
    promptBefore: 'He is my brother.',
    promptAfter: 'name is Oliver.',
    answer: 'His',
    options: ['His', 'Her', 'She'],
    translation: 'Él es mi hermano. Su nombre es Oliver.',
    grammarCategory: 'Possessives (Her vs His)',
    iconKey: 'brother',
  },
  {
    id: 'w2_a3',
    promptBefore: 'She is my sister.',
    promptAfter: 'name is Emma.',
    answer: 'Her',
    options: ['Her', 'His', 'He'],
    translation: 'Ella es mi hermana. Su nombre es Emma.',
    grammarCategory: 'Possessives (Her vs His)',
    iconKey: 'sister',
  },
  {
    id: 'w2_a4',
    promptBefore: '',
    promptAfter: 'are my parents.',
    answer: 'They',
    options: ['They', 'She', 'He'],
    translation: 'Ellos son mis padres.',
    grammarCategory: 'Pronouns (He / She / They)',
    iconKey: 'parents',
  },
];

// World 3 City Destination Mission
export interface CityMissionItem {
  id: string;
  characterName: string;
  clue: string;
  targetSentence: string;
  correctPlace: string;
  options: string[];
  iconKey: string;
}

export const WORLD3_MISSIONS: CityMissionItem[] = [
  {
    id: 'w3_m1',
    characterName: 'Nurse Emma',
    clue: 'I help doctors and care for sick people.',
    targetSentence: 'She works at a hospital.',
    correctPlace: 'Hospital',
    options: ['Hospital', 'Bakery', 'Park'],
    iconKey: 'nurse',
  },
  {
    id: 'w3_m2',
    characterName: 'Leo',
    clue: 'I want to borrow two English storybooks.',
    targetSentence: 'He is at the library.',
    correctPlace: 'Library',
    options: ['Library', 'Police station', 'Bank'],
    iconKey: 'library',
  },
  {
    id: 'w3_m3',
    characterName: 'Maya',
    clue: 'I need fresh apples, milk, and rice.',
    targetSentence: 'I go to the supermarket.',
    correctPlace: 'Supermarket',
    options: ['Supermarket', 'Pharmacy', 'School'],
    iconKey: 'supermarket',
  },
  {
    id: 'w3_m4',
    characterName: 'Chef Marco',
    clue: 'I cook pasta and warm bread for hungry guests.',
    targetSentence: 'He works at a restaurant.',
    correctPlace: 'Restaurant',
    options: ['Restaurant', 'Bank', 'Park'],
    iconKey: 'chef',
  },
  {
    id: 'w3_m5',
    characterName: 'Teacher Clara',
    clue: 'I teach English to my students every morning.',
    targetSentence: 'She works at a school.',
    correctPlace: 'School',
    options: ['School', 'Bakery', 'Hospital'],
    iconKey: 'teacher',
  },
];

// World 4 House Organizer Mission
export interface HouseRoomItem {
  id: string;
  objectWord: string;
  iconKey: string;
  correctRoom: 'bedroom' | 'kitchen' | 'bathroom' | 'living_room';
  sentence: string;
}

export const WORLD4_ORGANIZE_ITEMS: HouseRoomItem[] = [
  { id: 'h_bed', objectWord: 'Bed', iconKey: 'bed', correctRoom: 'bedroom', sentence: 'There is a bed in the bedroom.' },
  { id: 'h_lamp', objectWord: 'Lamp', iconKey: 'lamp', correctRoom: 'bedroom', sentence: 'The lamp is next to the bed.' },
  { id: 'h_fridge', objectWord: 'Fridge', iconKey: 'fridge', correctRoom: 'kitchen', sentence: 'There is a fridge in the kitchen.' },
  { id: 'h_stove', objectWord: 'Stove', iconKey: 'stove', correctRoom: 'kitchen', sentence: 'The stove is in the kitchen.' },
  { id: 'h_mirror', objectWord: 'Mirror', iconKey: 'mirror', correctRoom: 'bathroom', sentence: 'The mirror is in the bathroom.' },
  { id: 'h_shower', objectWord: 'Shower', iconKey: 'shower', correctRoom: 'bathroom', sentence: 'There is a shower in the bathroom.' },
  { id: 'h_sofa', objectWord: 'Sofa', iconKey: 'sofa', correctRoom: 'living_room', sentence: 'There is a sofa in the living room.' },
  { id: 'h_tv', objectWord: 'Television', iconKey: 'television', correctRoom: 'living_room', sentence: 'The television is in the living room.' },
];

// World 5 Character Lab Mission
export interface CharacterTargetBlueprint {
  id: string;
  characterName: string;
  descriptionLines: string[];
  targetHeight: 'tall' | 'short';
  targetHairStyle: 'curly' | 'straight';
  targetHairLength: 'long' | 'short';
  targetEyeColor: 'brown' | 'blue';
  targetGlasses: boolean;
  targetBeard: boolean;
}

export const WORLD5_BLUEPRINTS: CharacterTargetBlueprint[] = [
  {
    id: 'c_bp1',
    characterName: 'Maya',
    descriptionLines: [
      'She is tall.',
      'She has long curly hair.',
      'She has brown eyes.',
      'She wears glasses.',
    ],
    targetHeight: 'tall',
    targetHairStyle: 'curly',
    targetHairLength: 'long',
    targetEyeColor: 'brown',
    targetGlasses: true,
    targetBeard: false,
  },
  {
    id: 'c_bp2',
    characterName: 'Lucas',
    descriptionLines: [
      'He is short.',
      'He has short straight hair.',
      'He has blue eyes.',
      'He has a beard.',
    ],
    targetHeight: 'short',
    targetHairStyle: 'straight',
    targetHairLength: 'short',
    targetEyeColor: 'blue',
    targetGlasses: false,
    targetBeard: true,
  },
];

// World 6 Connection Master (Subject + Verb + Complement with color cues)
export interface ConnectionPair {
  id: string;
  subject: string;
  verb: string;
  complement: string;
  fullSentence: string;
  hasAdjective?: boolean;
  adjectiveWord?: string;
}

export const WORLD6_CONNECTIONS: ConnectionPair[] = [
  {
    id: 'w6_c1',
    subject: 'A doctor',
    verb: 'works',
    complement: 'at a hospital.',
    fullSentence: 'A doctor works at a hospital.',
  },
  {
    id: 'w6_c2',
    subject: 'My mother',
    verb: 'cooks',
    complement: 'in the kitchen.',
    fullSentence: 'My mother cooks in the kitchen.',
  },
  {
    id: 'w6_c3',
    subject: 'My brother',
    verb: 'has',
    complement: 'short hair.',
    fullSentence: 'My brother has short hair.',
    hasAdjective: true,
    adjectiveWord: 'short',
  },
  {
    id: 'w6_c4',
    subject: 'A teacher',
    verb: 'works',
    complement: 'at a school.',
    fullSentence: 'A teacher works at a school.',
  },
  {
    id: 'w6_c5',
    subject: 'A chef',
    verb: 'cooks',
    complement: 'delicious food.',
    fullSentence: 'A chef cooks delicious food.',
    hasAdjective: true,
    adjectiveWord: 'delicious',
  },
  {
    id: 'w6_c6',
    subject: 'My sister',
    verb: 'wears',
    complement: 'round glasses.',
    fullSentence: 'My sister wears round glasses.',
    hasAdjective: true,
    adjectiveWord: 'round',
  },
  {
    id: 'w6_c7',
    subject: 'The nurse',
    verb: 'helps',
    complement: 'sick people.',
    fullSentence: 'The nurse helps sick people.',
    hasAdjective: true,
    adjectiveWord: 'sick',
  },
  {
    id: 'w6_c8',
    subject: 'My father',
    verb: 'reads',
    complement: 'at the library.',
    fullSentence: 'My father reads at the library.',
  },
];

// World 7 Sentence Factory (Progressive 3 -> 4-5 -> 6-8 words + distractors + multi-variant acceptance)
export interface SentenceTile {
  id: string;
  text: string;
  role: GrammarRole;
  isDistractor?: boolean;
}

export interface SentenceChallenge {
  id: string;
  tier: 1 | 2 | 3; // 1 = 3-4 words, 2 = 4-5 words, 3 = 6-8 words
  tierLabel: string;
  promptHint: string;
  spanishMeaning: string;
  grammarCategory: string;
  tiles: SentenceTile[];
  acceptedSentences: string[]; // normalized lowercase without ending punctuation
  keyStructureCheck: {
    mustContain?: string[];
    expectedStart?: string[];
    tip: string;
  };
}

export const WORLD7_SENTENCES: SentenceChallenge[] = [
  // Tier 1: 3–4 words
  {
    id: 'sf_1',
    tier: 1,
    tierLabel: 'Tier 1 · Core Structure',
    promptHint: 'Say what her job is.',
    spanishMeaning: 'Ella es doctora.',
    grammarCategory: 'Pronoun + be + article + job',
    tiles: [
      { id: 't1', text: 'She', role: 'subject' },
      { id: 't2', text: 'is', role: 'verb' },
      { id: 't3', text: 'a', role: 'neutral' },
      { id: 't4', text: 'doctor', role: 'complement' },
    ],
    acceptedSentences: ['she is a doctor'],
    keyStructureCheck: {
      expectedStart: ['she'],
      tip: 'Start with the subject "She", then verb "is", article "a", and the job "doctor".',
    },
  },
  {
    id: 'sf_2',
    tier: 1,
    tierLabel: 'Tier 1 · Core Structure',
    promptHint: 'Describe his height.',
    spanishMeaning: 'Él es alto.',
    grammarCategory: 'Pronoun + be + adjective',
    tiles: [
      { id: 't1', text: 'He', role: 'subject' },
      { id: 't2', text: 'is', role: 'verb' },
      { id: 't3', text: 'tall', role: 'adjective' },
      { id: 't4', text: 'has', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: ['he is tall'],
    keyStructureCheck: {
      expectedStart: ['he'],
      tip: 'For height, use "is" (not "has"): "He is tall."',
    },
  },
  // Tier 2: 4–5 words
  {
    id: 'sf_3',
    tier: 2,
    tierLabel: 'Tier 2 · Workplace & Prepositions',
    promptHint: 'Say where he works.',
    spanishMeaning: 'Él trabaja en un hospital.',
    grammarCategory: 'Subject + works at + place',
    tiles: [
      { id: 't1', text: 'He', role: 'subject' },
      { id: 't2', text: 'works', role: 'verb' },
      { id: 't3', text: 'at', role: 'neutral' },
      { id: 't4', text: 'a', role: 'neutral' },
      { id: 't5', text: 'hospital', role: 'complement' },
      { id: 't6', text: 'work', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: ['he works at a hospital'],
    keyStructureCheck: {
      expectedStart: ['he'],
      tip: 'With "He", add -s to the verb ("works") and use the preposition "at": "He works at a hospital."',
    },
  },
  {
    id: 'sf_4',
    tier: 2,
    tierLabel: 'Tier 2 · Family & Appearance',
    promptHint: 'Describe your sister’s hair.',
    spanishMeaning: 'Mi hermana tiene cabello largo.',
    grammarCategory: 'Possessive + noun + has + adjective + noun',
    tiles: [
      { id: 't1', text: 'My', role: 'subject' },
      { id: 't2', text: 'sister', role: 'subject' },
      { id: 't3', text: 'has', role: 'verb' },
      { id: 't4', text: 'long', role: 'adjective' },
      { id: 't5', text: 'hair', role: 'complement' },
      { id: 't6', text: 'is', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: ['my sister has long hair'],
    keyStructureCheck: {
      expectedStart: ['my'],
      tip: 'Use "has" for hair and place the adjective before the noun: "My sister has long hair."',
    },
  },
  {
    id: 'sf_5',
    tier: 2,
    tierLabel: 'Tier 2 · Everyday Actions',
    promptHint: 'Say what a chef does.',
    spanishMeaning: 'Un chef cocina comida deliciosa.',
    grammarCategory: 'Article + job + verb + adjective + noun',
    tiles: [
      { id: 't1', text: 'A', role: 'subject' },
      { id: 't2', text: 'chef', role: 'subject' },
      { id: 't3', text: 'cooks', role: 'verb' },
      { id: 't4', text: 'delicious', role: 'adjective' },
      { id: 't5', text: 'food', role: 'complement' },
    ],
    acceptedSentences: ['a chef cooks delicious food', 'a chef cooks food'],
    keyStructureCheck: {
      expectedStart: ['a'],
      tip: 'Put the subject "A chef" first, then verb "cooks", then "delicious food".',
    },
  },
  // Tier 3: 6–8 words with distractors and valid variants
  {
    id: 'sf_6',
    tier: 3,
    tierLabel: 'Tier 3 · Spatial Rooms',
    promptHint: 'Describe what is inside the kitchen.',
    spanishMeaning: 'Hay una nevera en la cocina.',
    grammarCategory: 'There is + object + in + room',
    tiles: [
      { id: 't1', text: 'There is', role: 'verb' },
      { id: 't2', text: 'a', role: 'neutral' },
      { id: 't3', text: 'fridge', role: 'subject' },
      { id: 't4', text: 'in', role: 'neutral' },
      { id: 't5', text: 'the', role: 'neutral' },
      { id: 't6', text: 'kitchen', role: 'complement' },
      { id: 't7', text: 'There are', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: [
      'there is a fridge in the kitchen',
      'in the kitchen there is a fridge',
    ],
    keyStructureCheck: {
      mustContain: ['there is', 'fridge', 'kitchen'],
      tip: 'Use "There is" for one singular object: "There is a fridge in the kitchen."',
    },
  },
  {
    id: 'sf_7',
    tier: 3,
    tierLabel: 'Tier 3 · Full Narrative',
    promptHint: 'Describe where your mother cooks.',
    spanishMeaning: 'Mi madre cocina en la cocina.',
    grammarCategory: 'Possessive + subject + verb + preposition + room',
    tiles: [
      { id: 't1', text: 'My', role: 'subject' },
      { id: 't2', text: 'mother', role: 'subject' },
      { id: 't3', text: 'cooks', role: 'verb' },
      { id: 't4', text: 'dinner', role: 'complement' },
      { id: 't5', text: 'in', role: 'neutral' },
      { id: 't6', text: 'the', role: 'neutral' },
      { id: 't7', text: 'kitchen', role: 'complement' },
      { id: 't8', text: 'cook', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: [
      'my mother cooks dinner in the kitchen',
      'my mother cooks in the kitchen',
      'in the kitchen my mother cooks dinner',
    ],
    keyStructureCheck: {
      expectedStart: ['my', 'in'],
      tip: 'Use "cooks" (3rd person -s) after "My mother", then "dinner in the kitchen".',
    },
  },
  {
    id: 'sf_8',
    tier: 3,
    tierLabel: 'Tier 3 · Full Narrative',
    promptHint: 'Describe where the lamp is in the bedroom.',
    spanishMeaning: 'La lámpara está al lado de la cama.',
    grammarCategory: 'Prepositions of place (next to)',
    tiles: [
      { id: 't1', text: 'The', role: 'subject' },
      { id: 't2', text: 'lamp', role: 'subject' },
      { id: 't3', text: 'is', role: 'verb' },
      { id: 't4', text: 'next to', role: 'neutral' },
      { id: 't5', text: 'the', role: 'complement' },
      { id: 't6', text: 'bed', role: 'complement' },
      { id: 't7', text: 'are', role: 'verb', isDistractor: true },
    ],
    acceptedSentences: ['the lamp is next to the bed'],
    keyStructureCheck: {
      expectedStart: ['the'],
      tip: 'Use "is" for a single lamp and "next to" before "the bed".',
    },
  },
];

// World 8 — The Missing Person Mystery (7 Missions)
export interface MysteryClueQuiz {
  step: number;
  title: string;
  clueText: string;
  question: string;
  options: { id: string; label: string; isCorrect: boolean; feedback: string }[];
  unlockedClueLine: string;
}

export const WORLD8_CLUE_STEPS: MysteryClueQuiz[] = [
  {
    step: 1,
    title: 'Clue 1 · Profession',
    clueText: 'A witness found a white medical uniform and a stethoscope on the bench.',
    question: 'What is the missing person’s profession?',
    options: [
      { id: 'a', label: 'She is a nurse.', isCorrect: true, feedback: 'Correct! Stethoscopes and medical uniforms belong to healthcare heroes.' },
      { id: 'b', label: 'She is a chef.', isCorrect: false, feedback: 'Chefs use frying pans and cook food. Check the stethoscope clue!' },
      { id: 'c', label: 'She is a pilot.', isCorrect: false, feedback: 'Pilots fly airplanes. Look closely at the medical clue.' },
    ],
    unlockedClueLine: 'She is a nurse.',
  },
  {
    step: 2,
    title: 'Clue 2 · Family Connection',
    clueText: 'Inside her notebook is a photo: "My sister Sofia and I live together in our cozy apartment."',
    question: 'Who does she live with?',
    options: [
      { id: 'a', label: 'She lives with her grandfather.', isCorrect: false, feedback: 'Check the note again — it mentions Sofia!' },
      { id: 'b', label: 'She lives with her sister.', isCorrect: true, feedback: 'Yes! Her sister Sofia confirmed she was heading downtown.' },
      { id: 'c', label: 'She lives with her uncle.', isCorrect: false, feedback: 'Try again — look at the family photo note.' },
    ],
    unlockedClueLine: 'She lives with her sister.',
  },
  {
    step: 3,
    title: 'Clue 3 · Home Objects',
    clueText: 'Sofia says: "Before leaving, she left her keys next to the cozy sofa where we watch TV."',
    question: 'Which sentence matches the clue in her home?',
    options: [
      { id: 'a', label: 'There is a tractor in her kitchen.', isCorrect: false, feedback: 'Tractors belong to farmers outdoors, not in a kitchen!' },
      { id: 'b', label: 'There is a sofa in her living room.', isCorrect: true, feedback: 'Spot on! Sofas and televisions belong in the living room.' },
      { id: 'c', label: 'There is a shower in her bedroom.', isCorrect: false, feedback: 'Showers belong in the bathroom. Try the living room clue!' },
    ],
    unlockedClueLine: 'There is a sofa in her living room.',
  },
  {
    step: 4,
    title: 'Clue 4 · City Place',
    clueText: 'Her badge says: "Night Shift — City Medical Center". She went straight to work!',
    question: 'Where does she work?',
    options: [
      { id: 'a', label: 'She works at a bakery.', isCorrect: false, feedback: 'A bakery sells bread. Where does a nurse work?' },
      { id: 'b', label: 'She works at a library.', isCorrect: false, feedback: 'Libraries are for reading books. Think about nurses!' },
      { id: 'c', label: 'She works at a hospital.', isCorrect: true, feedback: 'Exactly right! Nurses care for patients at the hospital.' },
    ],
    unlockedClueLine: 'She works at a hospital.',
  },
  {
    step: 5,
    title: 'Clue 5 · Physical Description',
    clueText: 'The bakery clerk saw her walk by: "She is short, has long brown hair, and wears round glasses!"',
    question: 'Which description matches our missing citizen?',
    options: [
      { id: 'a', label: 'He is tall and has a beard.', isCorrect: false, feedback: 'Look at the pronouns and hair clues from the clerk.' },
      { id: 'b', label: 'She has long brown hair and wears glasses.', isCorrect: true, feedback: 'Great detective work! You have her full physical profile.' },
      { id: 'c', label: 'She has short curly hair and no glasses.', isCorrect: false, feedback: 'Almost! Re-read the hair length and glasses clue.' },
    ],
    unlockedClueLine: 'She has long brown hair and wears glasses.',
  },
];

export interface MysterySuspect {
  id: string;
  name: string;
  job: string;
  summary: string;
  isTarget: boolean;
  hairStyle: 'long' | 'short' | 'curly' | 'bob';
  hairColor: string;
  skinTone: string;
  glasses: boolean;
  beard: boolean;
  outfitColor: string;
}

export const WORLD8_SUSPECTS: MysterySuspect[] = [
  {
    id: 'sus_oliver',
    name: 'Oliver',
    job: 'Chef',
    summary: 'Tall · Short dark hair · Beard · Works at a restaurant',
    isTarget: false,
    hairStyle: 'short',
    hairColor: '#3B2F2F',
    skinTone: '#E8B896',
    glasses: false,
    beard: true,
    outfitColor: '#FFD0B5',
  },
  {
    id: 'sus_emma',
    name: 'Emma',
    job: 'Nurse',
    summary: 'Short · Long brown hair · Round glasses · Works at a hospital',
    isTarget: true,
    hairStyle: 'long',
    hairColor: '#5C3A21',
    skinTone: '#F1C6A7',
    glasses: true,
    beard: false,
    outfitColor: '#83C9F4',
  },
  {
    id: 'sus_maya',
    name: 'Maya',
    job: 'Teacher',
    summary: 'Tall · Curly black hair · No glasses · Works at a school',
    isTarget: false,
    hairStyle: 'curly',
    hairColor: '#1E2430',
    skinTone: '#A56C4C',
    glasses: false,
    beard: false,
    outfitColor: '#C7B9F5',
  },
  {
    id: 'sus_clara',
    name: 'Clara',
    job: 'Photographer',
    summary: 'Short · Bob blonde hair · Glasses · Works at the park',
    isTarget: false,
    hairStyle: 'bob',
    hairColor: '#D4A857',
    skinTone: '#F8D9C2',
    glasses: true,
    beard: false,
    outfitColor: '#A8E6CF',
  },
];
