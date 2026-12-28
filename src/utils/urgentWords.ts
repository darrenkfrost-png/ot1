import { wordsIn } from './careSearch';

/*
 * WORDS THAT MAY BE AN EMERGENCY, the way people really type them.
 *
 * When one of these is typed the search leads with the clinic's own answer
 * about 999 and A&E, and offers NO treatment and NO person beside it: "face
 * drooping" once offered a face massage. Better to show the urgent answer to
 * somebody who did not need it than to miss somebody who did.
 *
 * Read against plain lower-case words, so "can't" is "cant" and "pins and
 * needles" is "numbness". Examples of both kinds are in scripts/audit-search.mjs.
 */
const LIMB = '(legs?|arms?|hands?|foot|feet|toes|fingers|face|groin|genitals?|saddle|bottom|buttocks?|bum|private parts|side|body|waist)';
const NOT = '(cant|cannot|can not|couldnt|unable|not able|wont|no|not|lost|losing|loss|trouble|difficulty|difficult|struggle|struggling|hard|stopped)';
const RED = [
  // feeling or strength gone, and the saddle area
  `${NOT} (\\w+ ){0,3}(feel|feeling|sensation|move|moving|control|use|using|walk|stand)\\b(.*\\b${LIMB})?$`,
  `${NOT} (\\w+ ){0,3}(feel|feeling|sensation|move|moving|control|use|using) (\\w+ ){0,4}${LIMB}`,
  `(numb|numbness|tingling|tingle|tingly) (\\w+ ){0,4}(groin|saddle|genitals?|private parts|between|bottom|buttocks?|bum|face|both)`,
  `(groin|saddle|genitals?|private parts|bottom|buttocks?|bum|face|both legs) (\\w+ ){0,3}(numb|numbness|tingling|tingle|tingly)`,
  'legs? (\\w+ ){0,3}(gave|gives|give|giving|given) way', 'legs? (\\w+ ){0,2}(collapsed|buckled|paralysed)', 'cauda', 'equina',
  // bladder and bowel
  `${NOT} (\\w+ ){0,3}(pee|peeing|wee|weeing|urinate|urinating|urine|poo|pooing|bladder|bowels?)`,
  '(wet|wetting|soil|soiled|soiling|pooed|peed|weed) (myself|himself|herself|themselves|the bed)', 'incontinen\\w*',
  'blood (in|when) (\\w+ ){0,3}(urine|wee|weeing|pee|peeing|poo|stools?|vomit|sick|cough\\w*)', '(cough|coughing|coughed|vomit|vomiting|throwing|being sick) (\\w+ ){0,2}blood',
  // stroke, heart, breathing, clots
  'strokes?', 'heart attack', 'cardiac', '(face|mouth|eye|eyelid|smile) (\\w+ ){0,3}(droop\\w*|dropped|fallen|sagging|lopsided)', 'droop\\w*', 'slur\\w*',
  `${NOT} (\\w+ ){0,2}(speak|speaking|talk|talking|swallow|swallowing|see|seeing)`, '(lost|loss of|losing|double|sudden) (\\w+ ){0,2}(vision|sight|eyesight)',
  'chest (\\w+ ){0,3}(pains?|painful|hurts?|hurting|tight|tightness|pressure|crushing|ache)', '(pains?|tightness|pressure|tight|crushing) (\\w+ ){0,3}chest',
  `${NOT} (\\w+ ){0,3}breath\\w*`, 'breathless\\w*', 'short(ness)? of breath', 'breathing (is )?(hard|difficult|difficulty|difficulties|trouble|problems?)', 'choking',
  'clots?', 'clotting', 'dvt', 'thrombosis', 'embolism', 'aneurysm',
  '(swollen|swelling|swelled|hot|red) (\\w+ ){0,3}(calf|calves)', '(calf|calves) (\\w+ ){0,3}(swollen|swelling|swelled|hot|red)', 'one (swollen )?leg (\\w+ ){0,2}swollen',
  // fits, faints, injury
  'seizures?', 'convuls\\w*', '(had|having|has|have) an? (epileptic )?fit', '(had|having|has|have) fits', 'epileptic fits?', 'black(ed|ing)? ?outs?', 'pass(ed|ing) out', 'faint(ed|ing)?', 'unconscious', 'collapsed?', 'paralys\\w*',
  'head (injury|injuries|trauma)', '(hit|banged|bumped|bashed|knocked|hurt) (\\w+ ){0,2}head', 'concuss\\w*',
  '(broke|broken|breaking|snapped|shattered) (\\w+ ){0,3}(bones?|back|neck|arm|leg|wrist|ankle|hip|foot|toe|finger|hand|elbow|shoulder|collarbone|collar|ribs?|knee|nose|jaw)',
  '(bones?|back|neck|arm|leg|wrist|ankle|hip|foot|toe|finger|hand|elbow|shoulder|collarbone|ribs?|knee|nose|jaw) (\\w+ ){0,2}(broke|broken|snapped)',
  '(car|road|traffic|bike|cycling|motorbike) (crash|accident)', '^broken$', 'fractur\\w*', 'dislocat\\w*', 'bleeding', 'poison\\w*', 'overdos\\w*', 'anaphyla\\w*', 'allergic reaction',
  '(had|have had|after|bad|nasty|serious) (a )?(bad |nasty |serious )?(fall|car crash|car accident|crash|accident)', 'fell (over|down|off|from|on)', 'fallen (over|down|off|from)',
  // infection, and the worst headache
  'meningitis', 'sepsis', 'stiff neck (\\w+ ){0,4}(rash|fever|temperature|vomit\\w*|sick)', '(rash|fever|temperature|vomiting) (\\w+ ){0,4}stiff neck',
  'high (temperature|temp|fever)', '(worst|thunderclap|sudden|sudden severe) headache', 'headache (\\w+ ){0,2}sudden\\w*',
  // in despair
  'suicid\\w*', '(want|wanted|wanting|going|wish|wishing|ready) (\\w+ ){0,3}(die|dead)', 'kill(ing)? (myself|me)', 'end(ing)? (my life|it all)', 'self harm\\w*', 'cut(ting)? myself',
].map((line) => new RegExp(`\\b(${line})\\b`));

export const isEmergency = (query: string): boolean => {
  const said = wordsIn(query).join(' ');
  return RED.some((line) => line.test(said));
};
