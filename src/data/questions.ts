import { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    word: "Benevolent", eng: "Well-meaning and kindly; generous", hin: "दयालु / परोपकारी", correct: "A",
    opts: [
      { l: "A", w: "Generous", d: "Willing to give freely", h: "उदार", type: "correct" },
      { l: "B", w: "Powerful", d: "Having great strength (unrelated)", h: "शक्तिशाली", type: "unrelated" },
      { l: "C", w: "Honest", d: "Truthful (unrelated)", h: "ईमानदार", type: "unrelated" },
      { l: "D", w: "Serious", d: "Solemn, not joking (unrelated)", h: "गंभीर", type: "unrelated" }
    ],
    example: "She is a benevolent teacher who helps everyone.",
    hin_ex: "वह एक दयालु शिक्षिका है जो सबकी मदद करती है।",
    related: ["Kind", "Generous", "Charitable", "Philanthropic"]
  },
  {
    word: "Belief", eng: "An acceptance that something is true", hin: "विश्वास", correct: "A",
    opts: [
      { l: "A", w: "Faith", d: "Complete trust or confidence", h: "विश्वास", type: "correct" },
      { l: "B", w: "Promise", d: "A commitment to do something (unrelated)", h: "वादा", type: "unrelated" },
      { l: "C", w: "System", d: "An organised structure (unrelated)", h: "प्रणाली", type: "unrelated" },
      { l: "D", w: "Religion", d: "A system of faith (close but narrow)", h: "धर्म", type: "unrelated" }
    ],
    example: "He has a strong belief in hard work.",
    hin_ex: "उसे कड़ी मेहनत पर दृढ़ विश्वास है।",
    related: ["Faith", "Trust", "Conviction", "Confidence"]
  },
  {
    word: "Brat", eng: "A child who behaves badly", hin: "बिगड़ा हुआ बच्चा", correct: "B",
    opts: [
      { l: "A", w: "Rich person", d: "A wealthy individual (unrelated)", h: "अमीर व्यक्ति", type: "unrelated" },
      { l: "B", w: "Spoilt child", d: "A badly-behaved child", h: "बिगड़ा हुआ बच्चा", type: "correct" },
      { l: "C", w: "Plump lady", d: "An overweight woman (unrelated)", h: "मोटी महिला", type: "unrelated" },
      { l: "D", w: "Wise man", d: "A knowledgeable person (opposite)", h: "बुद्धिमान", type: "opposite" }
    ],
    example: "He behaved like a brat and refused to share.",
    hin_ex: "उसने बिगड़े हुए बच्चे की तरह व्यवहार किया।",
    related: ["Spoilt child", "Rascal", "Imp", "Ruffian"]
  },
  {
    word: "Breakthrough", eng: "A sudden important development", hin: "बड़ी खोज / सफलता", correct: "A",
    opts: [
      { l: "A", w: "Discovery", d: "Finding something new", h: "बड़ी खोज", type: "correct" },
      { l: "B", w: "Disaster", d: "A catastrophic event (opposite)", h: "आपदा", type: "opposite" },
      { l: "C", w: "Failure", d: "Lack of success (opposite)", h: "असफलता", type: "opposite" },
      { l: "D", w: "Accident", d: "An unplanned event (unrelated)", h: "दुर्घटना", type: "unrelated" }
    ],
    example: "Scientists made a major breakthrough in cancer research.",
    hin_ex: "वैज्ञानिकों ने कैंसर अनुसंधान में बड़ी खोज की।",
    related: ["Discovery", "Achievement", "Advance", "Milestone"]
  },
  {
    word: "Banner", eng: "A large sign or advertisement", hin: "झंडा / पोस्टर", correct: "C",
    opts: [
      { l: "A", w: "March", d: "To walk in an organised manner (unrelated)", h: "मार्च करना", type: "unrelated" },
      { l: "B", w: "Truth", d: "A fact (unrelated)", h: "सत्य", type: "unrelated" },
      { l: "C", w: "Poster", d: "A large printed sign", h: "पोस्टर", type: "correct" },
      { l: "D", w: "Protest", d: "A demonstration (unrelated)", h: "विरोध", type: "unrelated" }
    ],
    example: "They carried a large banner at the rally.",
    hin_ex: "उन्होंने रैली में एक बड़ा बैनर उठाया।",
    related: ["Poster", "Flag", "Placard", "Hoarding"]
  },
  {
    word: "Bang", eng: "A sudden loud noise; to hit hard", hin: "जोर से आवाज करना / मारना", correct: "B",
    opts: [
      { l: "A", w: "Ride", d: "To travel on (unrelated)", h: "सवारी करना", type: "unrelated" },
      { l: "B", w: "Beat", d: "To hit hard", h: "जोर से मारना", type: "correct" },
      { l: "C", w: "Ring", d: "To make a bell sound (unrelated)", h: "घंटी बजाना", type: "unrelated" },
      { l: "D", w: "Sing", d: "To make musical sounds (unrelated)", h: "गाना", type: "unrelated" }
    ],
    example: "She banged the door and left angrily.",
    hin_ex: "उसने दरवाज़ा जोर से बंद किया और गुस्से में चली गई।",
    related: ["Beat", "Slam", "Thump", "Knock"]
  },
  {
    word: "Brazen", eng: "Bold and without shame", hin: "बेशर्म", correct: "C",
    opts: [
      { l: "A", w: "Modest", d: "Having humility (opposite)", h: "विनम्र", type: "opposite" },
      { l: "B", w: "Shy", d: "Timid, hesitant (opposite)", h: "शर्मीला", type: "opposite" },
      { l: "C", w: "Shameless", d: "Without shame", h: "बेशर्म", type: "correct" },
      { l: "D", w: "Ashamed", d: "Feeling guilt (opposite)", h: "शर्मिंदा", type: "opposite" }
    ],
    example: "His brazen attitude shocked everyone in the room.",
    hin_ex: "उसके बेशर्म रवैये ने कमरे में सभी को चौंका दिया।",
    related: ["Shameless", "Impudent", "Audacious", "Insolent"]
  },
  {
    word: "Baffled", eng: "Totally confused and unable to understand", hin: "उलझन में / भ्रमित", correct: "A",
    opts: [
      { l: "A", w: "Confused", d: "Unable to understand clearly", h: "उलझा हुआ / भ्रमित", type: "correct" },
      { l: "B", w: "Upset", d: "Emotionally disturbed (unrelated)", h: "परेशान", type: "unrelated" },
      { l: "C", w: "Capable", d: "Having ability (opposite)", h: "सक्षम", type: "opposite" },
      { l: "D", w: "Anger", d: "A strong feeling of annoyance (unrelated)", h: "क्रोध", type: "unrelated" }
    ],
    example: "The detective was baffled by the missing clue.",
    hin_ex: "जासूस गायब सुराग से उलझन में पड़ गया।",
    related: ["Confused", "Puzzled", "Perplexed", "Bewildered"]
  },
  {
    word: "Bleak", eng: "Lacking hope or encouragement; gloomy", hin: "उदास / निराशाजनक", correct: "B",
    opts: [
      { l: "A", w: "Slow", d: "Not fast (unrelated)", h: "धीमा", type: "unrelated" },
      { l: "B", w: "Gloomy", d: "Dark and without hope", h: "उदास / अंधकारमय", type: "correct" },
      { l: "C", w: "Frail", d: "Weak and delicate (unrelated)", h: "कमज़ोर", type: "unrelated" },
      { l: "D", w: "Sudden", d: "Happening without warning (unrelated)", h: "अचानक", type: "unrelated" }
    ],
    example: "The economic outlook looks bleak this year.",
    hin_ex: "इस साल आर्थिक दृष्टिकोण निराशाजनक दिख रहा है।",
    related: ["Gloomy", "Hopeless", "Dreary", "Desolate"]
  },
  {
    word: "Bizarre", eng: "Very strange or unusual", hin: "अजीब", correct: "C",
    opts: [
      { l: "A", w: "Normal", d: "Typical, usual (opposite)", h: "सामान्य", type: "opposite" },
      { l: "B", w: "Usual", d: "Common (opposite)", h: "सामान्य", type: "opposite" },
      { l: "C", w: "Weird", d: "Strange, unusual", h: "अजीब", type: "correct" },
      { l: "D", w: "Common", d: "Ordinary (opposite)", h: "आम", type: "opposite" }
    ],
    example: "His bizarre behaviour puzzled his friends.",
    hin_ex: "उसके अजीब व्यवहार ने उसके दोस्तों को हैरान कर दिया।",
    related: ["Weird", "Strange", "Eccentric", "Peculiar"]
  },
  {
    word: "Blasphemous", eng: "Disrespectful towards sacred things", hin: "अपमानजनक / धर्मनिंदक", correct: "B",
    opts: [
      { l: "A", w: "Costly", d: "Expensive (unrelated)", h: "महंगा", type: "unrelated" },
      { l: "B", w: "Disrespectful", d: "Showing lack of respect", h: "अपमानजनक", type: "correct" },
      { l: "C", w: "Reality", d: "The state of things as they are (unrelated)", h: "वास्तविकता", type: "unrelated" },
      { l: "D", w: "Authentic", d: "Real and genuine (unrelated)", h: "प्रामाणिक", type: "unrelated" }
    ],
    example: "The blasphemous remarks offended the entire community.",
    hin_ex: "उसकी धर्मनिंदक टिप्पणियों ने पूरे समाज को ठेस पहुँचाई।",
    related: ["Disrespectful", "Sacrilegious", "Profane", "Irreverent"]
  },
  {
    word: "Buddy", eng: "A close friend or companion", hin: "दोस्त", correct: "C",
    opts: [
      { l: "A", w: "Royal", d: "Having to do with a king (unrelated)", h: "शाही", type: "unrelated" },
      { l: "B", w: "Foe", d: "An enemy (opposite)", h: "दुश्मन", type: "opposite" },
      { l: "C", w: "Associate", d: "A partner or friend", h: "साथी / दोस्त", type: "correct" },
      { l: "D", w: "Enemy", d: "An opponent (opposite)", h: "दुश्मन", type: "opposite" }
    ],
    example: "He is my childhood buddy.",
    hin_ex: "वह मेरा बचपन का दोस्त है।",
    related: ["Friend", "Pal", "Companion", "Comrade"]
  },
  {
    word: "Bogus", eng: "Not genuine; fake", hin: "नकली", correct: "C",
    opts: [
      { l: "A", w: "Humane", d: "Kind and caring (unrelated)", h: "दयालु", type: "unrelated" },
      { l: "B", w: "Strong", d: "Having power (unrelated)", h: "मज़बूत", type: "unrelated" },
      { l: "C", w: "False", d: "Not real, fake", h: "नकली / झूठा", type: "correct" },
      { l: "D", w: "Criticize", d: "To express disapproval (unrelated)", h: "आलोचना करना", type: "unrelated" }
    ],
    example: "The police arrested him for using a bogus document.",
    hin_ex: "पुलिस ने उसे नकली दस्तावेज़ इस्तेमाल करने पर गिरफ्तार किया।",
    related: ["Fake", "False", "Counterfeit", "Spurious"]
  },
  {
    word: "Benevolence", eng: "The quality of being kind and generous", hin: "दया / करुणा", correct: "C",
    opts: [
      { l: "A", w: "Softness", d: "Gentleness (close but not exact)", h: "कोमलता", type: "unrelated" },
      { l: "B", w: "Apathy", d: "Lack of interest (opposite)", h: "उदासीनता", type: "opposite" },
      { l: "C", w: "Compassion", d: "Sympathy and kindness", h: "दया / करुणा", type: "correct" },
      { l: "D", w: "Emotion", d: "A feeling (unrelated)", h: "भावना", type: "unrelated" }
    ],
    example: "Her benevolence towards the poor is admirable.",
    hin_ex: "गरीबों के प्रति उसकी दयालुता प्रशंसनीय है।",
    related: ["Compassion", "Kindness", "Generosity", "Philanthropy"]
  },
  {
    word: "Boldness", eng: "Willingness to take risks; bravery", hin: "साहस", correct: "D",
    opts: [
      { l: "A", w: "Eagerness", d: "Enthusiasm (unrelated)", h: "उत्साह", type: "unrelated" },
      { l: "B", w: "Cruelty", d: "Causing pain (unrelated)", h: "क्रूरता", type: "unrelated" },
      { l: "C", w: "Wisdom", d: "Knowledge and judgment (unrelated)", h: "बुद्धिमानी", type: "unrelated" },
      { l: "D", w: "Bravery", d: "Courageous behaviour", h: "साहस", type: "correct" }
    ],
    example: "Her boldness in speaking the truth was remarkable.",
    hin_ex: "सच बोलने में उसकी साहसिकता उल्लेखनीय थी।",
    related: ["Bravery", "Courage", "Daring", "Audacity"]
  },
  {
    word: "Banter", eng: "Playful and friendly teasing or joking", hin: "मज़ाकिया बातचीत", correct: "A",
    opts: [
      { l: "A", w: "Repartee", d: "Witty and quick conversation", h: "मज़ाकिया जवाब", type: "correct" },
      { l: "B", w: "Rebuke", d: "Sharp criticism (unrelated)", h: "फटकार", type: "unrelated" },
      { l: "C", w: "Support", d: "To back something (unrelated)", h: "समर्थन", type: "unrelated" },
      { l: "D", w: "Praise", d: "To express approval (unrelated)", h: "प्रशंसा", type: "unrelated" }
    ],
    example: "There was light-hearted banter among the teammates.",
    hin_ex: "टीम के सदस्यों के बीच हल्की-फुल्की मज़ाकिया बातचीत हो रही थी।",
    related: ["Repartee", "Wit", "Joking", "Teasing"]
  },
  {
    word: "Benign", eng: "Gentle and not harmful", hin: "दयालु / सौम्य", correct: "C",
    opts: [
      { l: "A", w: "Beneficiary", d: "One who benefits (unrelated)", h: "लाभार्थी", type: "unrelated" },
      { l: "B", w: "Noisy", d: "Making loud sounds (unrelated)", h: "शोरगुल वाला", type: "unrelated" },
      { l: "C", w: "Benevolent", d: "Kind and generous", h: "दयालु / परोपकारी", type: "correct" },
      { l: "D", w: "Boring", d: "Dull (unrelated)", h: "उबाऊ", type: "unrelated" }
    ],
    example: "The doctor confirmed the tumour was benign.",
    hin_ex: "डॉक्टर ने पुष्टि की कि ट्यूमर हानिरहित है।",
    related: ["Kind", "Harmless", "Gentle", "Mild"]
  },
  {
    word: "Ban", eng: "To officially forbid something", hin: "प्रतिबंध", correct: "B",
    opts: [
      { l: "A", w: "Break", d: "To shatter (unrelated)", h: "तोड़ना", type: "unrelated" },
      { l: "B", w: "Prohibit", d: "To officially forbid", h: "प्रतिबंधित करना", type: "correct" },
      { l: "C", w: "Abandon", d: "To give up (unrelated)", h: "त्यागना", type: "unrelated" },
      { l: "D", w: "Allow", d: "To permit (opposite)", h: "अनुमति देना", type: "opposite" }
    ],
    example: "The government imposed a ban on plastic bags.",
    hin_ex: "सरकार ने प्लास्टिक बैग पर प्रतिबंध लगाया।",
    related: ["Prohibit", "Forbid", "Disallow", "Bar"]
  },
  {
    word: "Barbed", eng: "Critically hurtful; having sharp points", hin: "तीखा / कटु", correct: "A",
    opts: [
      { l: "A", w: "Spiteful", d: "Deliberately hurtful", h: "तीखा / कटु", type: "correct" },
      { l: "B", w: "Kind", d: "Caring (opposite)", h: "दयालु", type: "opposite" },
      { l: "C", w: "Passive", d: "Not active (opposite)", h: "निष्क्रिय", type: "opposite" },
      { l: "D", w: "Gentle", d: "Mild and soft (opposite)", h: "सौम्य", type: "opposite" }
    ],
    example: "He made a barbed comment about her appearance.",
    hin_ex: "उसने उसके रूप-रंग के बारे में कटु टिप्पणी की।",
    related: ["Spiteful", "Cutting", "Sarcastic", "Stinging"]
  },
  {
    word: "Backfire", eng: "To have the opposite effect to what was intended", hin: "उल्टा असर होना", correct: "D",
    opts: [
      { l: "A", w: "Flood", d: "An overflow of water (unrelated)", h: "बाढ़", type: "unrelated" },
      { l: "B", w: "Florid", d: "Having a red flushed appearance (unrelated)", h: "लालिमायुक्त", type: "unrelated" },
      { l: "C", w: "Flourish", d: "To grow well (unrelated)", h: "फलना-फूलना", type: "unrelated" },
      { l: "D", w: "Collapse", d: "To fall apart; to fail completely", h: "ढह जाना / उल्टा असर", type: "correct" }
    ],
    example: "The plan backfired and caused more problems.",
    hin_ex: "योजना उल्टा असर कर गई और और अधिक समस्याएँ पैदा हो गईं।",
    related: ["Boomerang", "Rebound", "Fail", "Misfire"]
  },
  {
    word: "Backstab", eng: "To betray someone who trusts you", hin: "धोखा देना", correct: "B",
    opts: [
      { l: "A", w: "Scold", d: "To criticise sharply (unrelated)", h: "डाँटना", type: "unrelated" },
      { l: "B", w: "Betray", d: "To be disloyal to someone who trusts you", h: "धोखा देना / विश्वासघात", type: "correct" },
      { l: "C", w: "Berate", d: "To scold angrily (unrelated)", h: "फटकारना", type: "unrelated" },
      { l: "D", w: "Chide", d: "To scold mildly (unrelated)", h: "डाँटना", type: "unrelated" }
    ],
    example: "He backstabbed his best friend for promotion.",
    hin_ex: "उसने प्रमोशन के लिए अपने दोस्त को धोखा दिया।",
    related: ["Betray", "Deceive", "Double-cross", "Stab in the back"]
  },
  {
    word: "Blunt", eng: "Having a direct manner; not sharp", hin: "कुंद / सीधा", correct: "D",
    opts: [
      { l: "A", w: "Sharp", d: "Having a fine edge (opposite)", h: "तेज़", type: "opposite" },
      { l: "B", w: "Timid", d: "Shy, lacking courage (unrelated)", h: "डरपोक", type: "unrelated" },
      { l: "C", w: "Angry", d: "Feeling strong displeasure (unrelated)", h: "क्रोधित", type: "unrelated" },
      { l: "D", w: "Dull", d: "Not sharp; without edge", h: "कुंद / धीमा", type: "correct" }
    ],
    example: "She gave a blunt answer without any politeness.",
    hin_ex: "उसने बिना किसी विनम्रता के कुंद जवाब दिया।",
    related: ["Dull", "Direct", "Forthright", "Outspoken"]
  },
  {
    word: "Bulky", eng: "Large and heavy; taking up much space", hin: "भारी / बड़ा", correct: "B",
    opts: [
      { l: "A", w: "Soft", d: "Not hard (unrelated)", h: "मुलायम", type: "unrelated" },
      { l: "B", w: "Massive", d: "Large and heavy", h: "बड़ा / विशाल", type: "correct" },
      { l: "C", w: "Active", d: "Lively and energetic (unrelated)", h: "सक्रिय", type: "unrelated" },
      { l: "D", w: "Alert", d: "Watchful (unrelated)", h: "सतर्क", type: "unrelated" }
    ],
    example: "The bulky furniture was hard to move.",
    hin_ex: "भारी फर्नीचर को हिलाना मुश्किल था।",
    related: ["Massive", "Large", "Hefty", "Cumbersome"]
  },
  {
    word: "Bloom", eng: "To produce flowers; to grow and develop", hin: "विकसित होना / खिलना", correct: "D",
    opts: [
      { l: "A", w: "Destroy", d: "To ruin (opposite)", h: "नष्ट करना", type: "opposite" },
      { l: "B", w: "Fade", d: "To lose colour/vitality (opposite)", h: "मुरझाना", type: "opposite" },
      { l: "C", w: "Wither", d: "To dry up (opposite)", h: "सूखना", type: "opposite" },
      { l: "D", w: "Develop", d: "To grow and improve", h: "विकसित होना", type: "correct" }
    ],
    example: "The flowers bloom beautifully in spring.",
    hin_ex: "फूल वसंत में सुंदर रूप से खिलते हैं।",
    related: ["Flourish", "Blossom", "Thrive", "Prosper"]
  },
  {
    word: "Bustle", eng: "To move about in an energetic and busy way", hin: "भागदौड़ करना", correct: "C",
    opts: [
      { l: "A", w: "Force", d: "Strength or power (unrelated)", h: "शक्ति", type: "unrelated" },
      { l: "B", w: "Praise", d: "To express approval (unrelated)", h: "प्रशंसा", type: "unrelated" },
      { l: "C", w: "Rush", d: "To move quickly", h: "भागदौड़ / जल्दबाज़ी", type: "correct" },
      { l: "D", w: "Avoid", d: "To stay away from (opposite)", h: "बचना", type: "opposite" }
    ],
    example: "The market was full of bustle during the festival.",
    hin_ex: "त्योहार के दौरान बाज़ार में भागदौड़ मची थी।",
    related: ["Rush", "Hustle", "Commotion", "Activity"]
  },
  {
    word: "Banish", eng: "To send someone away from a place as punishment", hin: "निर्वासित करना", correct: "C",
    opts: [
      { l: "A", w: "Learn", d: "To gain knowledge (unrelated)", h: "सीखना", type: "unrelated" },
      { l: "B", w: "Invent", d: "To create something new (unrelated)", h: "आविष्कार करना", type: "unrelated" },
      { l: "C", w: "Exile", d: "To expel from one's country", h: "निर्वासित करना", type: "correct" },
      { l: "D", w: "Prepare", d: "To make ready (unrelated)", h: "तैयार करना", type: "unrelated" }
    ],
    example: "The king banished the traitor from the kingdom.",
    hin_ex: "राजा ने गद्दार को राज्य से निर्वासित कर दिया।",
    related: ["Exile", "Expel", "Deport", "Ostracize"]
  },
  {
    word: "Breezy", eng: "Pleasantly windy; cheerfully casual", hin: "हवादार / हल्का-फुल्का", correct: "C",
    opts: [
      { l: "A", w: "Noisy", d: "Making loud sound (unrelated)", h: "शोरगुल वाला", type: "unrelated" },
      { l: "B", w: "Humid", d: "Having high moisture content (unrelated)", h: "आर्द्र", type: "unrelated" },
      { l: "C", w: "Airy", d: "Having fresh air flowing through", h: "हवादार", type: "correct" },
      { l: "D", w: "Dusty", d: "Covered in dust (unrelated)", h: "धूल-भरा", type: "unrelated" }
    ],
    example: "We enjoyed a breezy walk by the sea.",
    hin_ex: "हमने समुद्र के किनारे हवादार सैर का आनंद लिया।",
    related: ["Airy", "Fresh", "Windy", "Blustery"]
  },
  {
    word: "Blast", eng: "An explosion; a very enjoyable experience", hin: "विस्फोट करना", correct: "B",
    opts: [
      { l: "A", w: "Glow", d: "To shine steadily (unrelated)", h: "चमकना", type: "unrelated" },
      { l: "B", w: "Blow up", d: "To explode", h: "विस्फोट करना", type: "correct" },
      { l: "C", w: "Plead", d: "To make an emotional appeal (unrelated)", h: "विनती करना", type: "unrelated" },
      { l: "D", w: "Offer", d: "To present something (unrelated)", h: "पेशकश करना", type: "unrelated" }
    ],
    example: "The gas cylinder blast damaged the building.",
    hin_ex: "गैस सिलेंडर के विस्फोट ने इमारत को क्षतिग्रस्त कर दिया।",
    related: ["Explosion", "Blow up", "Detonation", "Bang"]
  },
  {
    word: "Brave", eng: "Ready to face danger without fear", hin: "बहादुर", correct: "C",
    opts: [
      { l: "A", w: "Cautious", d: "Careful, avoiding danger (opposite)", h: "सावधान", type: "opposite" },
      { l: "B", w: "Timid", d: "Shy, lacking courage (opposite)", h: "डरपोक", type: "opposite" },
      { l: "C", w: "Daring", d: "Bold, willing to take risks", h: "साहसी / बहादुर", type: "correct" },
      { l: "D", w: "Mild", d: "Gentle, not extreme (opposite)", h: "सौम्य", type: "opposite" }
    ],
    example: "The brave soldier saved many lives.",
    hin_ex: "बहादुर सैनिक ने कई जानें बचाईं।",
    related: ["Daring", "Courageous", "Fearless", "Valiant"]
  },
  {
    word: "Beautiful", eng: "Pleasing the senses aesthetically", hin: "सुंदर", correct: "A",
    opts: [
      { l: "A", w: "Comely", d: "Pleasant to look at; attractive", h: "सुंदर / आकर्षक", type: "correct" },
      { l: "B", w: "Boring", d: "Dull and uninteresting (opposite)", h: "उबाऊ", type: "opposite" },
      { l: "C", w: "Dull", d: "Lacking interest (opposite)", h: "नीरस", type: "opposite" },
      { l: "D", w: "Plain", d: "Simple, not attractive (opposite)", h: "सादा", type: "opposite" }
    ],
    example: "The beautiful scenery left us speechless.",
    hin_ex: "सुंदर दृश्य ने हमें अवाक कर दिया।",
    related: ["Comely", "Gorgeous", "Attractive", "Lovely"]
  },
  {
    word: "Bargain", eng: "An agreement made after negotiation", hin: "सौदा / मोलभाव", correct: "A",
    opts: [
      { l: "A", w: "Deal", d: "An agreement reached after negotiation", h: "सौदा", type: "correct" },
      { l: "B", w: "Alert", d: "Watchful (unrelated)", h: "सतर्क", type: "unrelated" },
      { l: "C", w: "Real", d: "Genuine (unrelated)", h: "वास्तविक", type: "unrelated" },
      { l: "D", w: "Cancel", d: "To call off (opposite)", h: "रद्द करना", type: "opposite" }
    ],
    example: "They struck a bargain at half the price.",
    hin_ex: "उन्होंने आधे दाम पर सौदा किया।",
    related: ["Deal", "Agreement", "Negotiation", "Transaction"]
  },
  {
    word: "Built up", eng: "Increased or developed over time", hin: "बढ़ा हुआ / विकसित", correct: "A",
    opts: [
      { l: "A", w: "Gained", d: "Obtained or increased", h: "बढ़ा / प्राप्त किया", type: "correct" },
      { l: "B", w: "Broken", d: "Damaged or destroyed (opposite)", h: "टूटा हुआ", type: "opposite" },
      { l: "C", w: "Regular", d: "Ordinary, usual (unrelated)", h: "नियमित", type: "unrelated" },
      { l: "D", w: "Careless", d: "Not cautious (unrelated)", h: "लापरवाह", type: "unrelated" }
    ],
    example: "Tension had built up between the two countries.",
    hin_ex: "दोनों देशों के बीच तनाव बढ़ गया था।",
    related: ["Accumulated", "Developed", "Increased", "Mounted"]
  },
  {
    word: "Brutal", eng: "Savagely cruel; harsh", hin: "क्रूर", correct: "A",
    opts: [
      { l: "A", w: "Cruel", d: "Causing pain deliberately", h: "क्रूर", type: "correct" },
      { l: "B", w: "Careful", d: "Taking caution (opposite)", h: "सावधान", type: "opposite" },
      { l: "C", w: "Cheerful", d: "Happy and lively (opposite)", h: "प्रसन्न", type: "opposite" },
      { l: "D", w: "Polite", d: "Well-mannered (opposite)", h: "विनम्र", type: "opposite" }
    ],
    example: "The boxer received a brutal beating.",
    hin_ex: "मुक्केबाज़ को क्रूर मार खानी पड़ी।",
    related: ["Cruel", "Savage", "Vicious", "Ferocious"]
  },
  {
    word: "Beguile", eng: "To charm or deceive someone", hin: "धोखा देना / भुलावे में रखना", correct: "B",
    opts: [
      { l: "A", w: "Disappoint", d: "To fail to fulfil expectations (unrelated)", h: "निराश करना", type: "unrelated" },
      { l: "B", w: "Deceive", d: "To mislead or trick", h: "धोखा देना", type: "correct" },
      { l: "C", w: "Hasten", d: "To move quickly (unrelated)", h: "जल्दी करना", type: "unrelated" },
      { l: "D", w: "Attract", d: "To draw towards (close but not exact)", h: "आकर्षित करना", type: "unrelated" }
    ],
    example: "He beguiled the villagers with false promises.",
    hin_ex: "उसने झूठे वादों से ग्रामीणों को धोखा दिया।",
    related: ["Deceive", "Charm", "Mislead", "Trick"]
  },
  {
    word: "Bliss", eng: "Perfect happiness; great joy", hin: "आनंद / परम खुशी", correct: "A",
    opts: [
      { l: "A", w: "Joy", d: "A feeling of great happiness", h: "आनंद", type: "correct" },
      { l: "B", w: "Grief", d: "Deep sadness (opposite)", h: "दुःख", type: "opposite" },
      { l: "C", w: "Sorrow", d: "A feeling of distress (opposite)", h: "शोक", type: "opposite" },
      { l: "D", w: "Fame", d: "Public recognition (unrelated)", h: "प्रसिद्धि", type: "unrelated" }
    ],
    example: "Walking in nature is pure bliss.",
    hin_ex: "प्रकृति में टहलना परम आनंद है।",
    related: ["Joy", "Ecstasy", "Euphoria", "Delight"]
  },
  {
    word: "Bitterness", eng: "Sharp, unpleasant emotion; resentment", hin: "कड़वाहट / नाराज़गी", correct: "B",
    opts: [
      { l: "A", w: "Storm", d: "A violent weather event (unrelated)", h: "तूफान", type: "unrelated" },
      { l: "B", w: "Rancour", d: "Deep-seated bitterness and resentment", h: "कड़वाहट / शत्रुता", type: "correct" },
      { l: "C", w: "Safety", d: "The condition of being protected (opposite)", h: "सुरक्षा", type: "opposite" },
      { l: "D", w: "Danger", d: "Risk of harm (unrelated)", h: "खतरा", type: "unrelated" }
    ],
    example: "There was bitterness between the two rivals.",
    hin_ex: "दोनों प्रतिद्वंद्वियों के बीच कड़वाहट थी।",
    related: ["Rancour", "Resentment", "Acrimony", "Animosity"]
  },
  {
    word: "Beneficial", eng: "Resulting in good; advantageous", hin: "लाभदायक", correct: "A",
    opts: [
      { l: "A", w: "Helpful", d: "Giving assistance; useful", h: "लाभदायक / मददगार", type: "correct" },
      { l: "B", w: "Surface", d: "The outer layer (unrelated)", h: "सतह", type: "unrelated" },
      { l: "C", w: "Attractive", d: "Pleasing to look at (unrelated)", h: "आकर्षक", type: "unrelated" },
      { l: "D", w: "Destroy", d: "To ruin (opposite)", h: "नष्ट करना", type: "opposite" }
    ],
    example: "Exercise is beneficial for health.",
    hin_ex: "व्यायाम स्वास्थ्य के लिए लाभदायक है।",
    related: ["Helpful", "Useful", "Advantageous", "Profitable"]
  },
  {
    word: "Bewilderment", eng: "A feeling of being completely confused", hin: "भ्रम / उलझन", correct: "B",
    opts: [
      { l: "A", w: "Agreement", d: "Consent or accord (unrelated)", h: "सहमति", type: "unrelated" },
      { l: "B", w: "Confusion", d: "The state of being bewildered", h: "भ्रम / उलझन", type: "correct" },
      { l: "C", w: "Arrangement", d: "An organisation of things (unrelated)", h: "व्यवस्था", type: "unrelated" },
      { l: "D", w: "Settlement", d: "A resolution (unrelated)", h: "निपटारा", type: "unrelated" }
    ],
    example: "He stared in bewilderment at the strange machine.",
    hin_ex: "वह अजीब मशीन को भ्रम में देखता रह गया।",
    related: ["Confusion", "Perplexity", "Puzzlement", "Disorientation"]
  },
  {
    word: "Bibliophile", eng: "A person who loves and collects books", hin: "पुस्तक प्रेमी", correct: "B",
    opts: [
      { l: "A", w: "Bubbly", d: "Cheerful and lively (unrelated)", h: "उत्साही", type: "unrelated" },
      { l: "B", w: "Booklover", d: "A person who loves books", h: "पुस्तक प्रेमी", type: "correct" },
      { l: "C", w: "Illiterate", d: "Unable to read (opposite)", h: "अनपढ़", type: "opposite" },
      { l: "D", w: "Non-Reader", d: "Someone who doesn't read (opposite)", h: "नहीं पढ़ने वाला", type: "opposite" }
    ],
    example: "As a bibliophile, she owns over 2000 books.",
    hin_ex: "पुस्तक प्रेमी होने के कारण उसके पास 2000 से ज़्यादा किताबें हैं।",
    related: ["Booklover", "Book enthusiast", "Avid reader", "Philobiblian"]
  },
  {
    word: "Batter", eng: "To hit hard and repeatedly", hin: "मारना / ठोकना", correct: "C",
    opts: [
      { l: "A", w: "Inform", d: "To give information (unrelated)", h: "सूचित करना", type: "unrelated" },
      { l: "B", w: "Happen", d: "To occur (unrelated)", h: "होना", type: "unrelated" },
      { l: "C", w: "Beat", d: "To strike repeatedly", h: "मारना / ठोकना", type: "correct" },
      { l: "D", w: "Help", d: "To assist (unrelated)", h: "मदद करना", type: "unrelated" }
    ],
    example: "Heavy rain battered the coastal villages.",
    hin_ex: "भारी बारिश ने तटीय गाँवों को बुरी तरह प्रभावित किया।",
    related: ["Beat", "Strike", "Pound", "Thrash"]
  },
  {
    word: "Boring", eng: "Not interesting; tedious", hin: "उबाऊ", correct: "A",
    opts: [
      { l: "A", w: "Monotonous", d: "Dull through lack of variety", h: "उबाऊ / एकरस", type: "correct" },
      { l: "B", w: "Furious", d: "Very angry (unrelated)", h: "क्रोधित", type: "unrelated" },
      { l: "C", w: "Shy", d: "Timid (unrelated)", h: "शर्मीला", type: "unrelated" },
      { l: "D", w: "Large", d: "Great in size (unrelated)", h: "बड़ा", type: "unrelated" }
    ],
    example: "The lecture was so boring that students fell asleep.",
    hin_ex: "व्याख्यान इतना उबाऊ था कि छात्र सो गए।",
    related: ["Monotonous", "Tedious", "Dull", "Dreary"]
  },
  {
    word: "Bully", eng: "A person who uses strength to harm others", hin: "दबंग / उत्पीड़क", correct: "D",
    opts: [
      { l: "A", w: "Plough", d: "A farming tool (unrelated)", h: "हल", type: "unrelated" },
      { l: "B", w: "Oxen", d: "Farm animals (unrelated)", h: "बैल", type: "unrelated" },
      { l: "C", w: "Collect", d: "To gather (unrelated)", h: "इकट्ठा करना", type: "unrelated" },
      { l: "D", w: "Oppressor", d: "One who uses power to harm others", h: "उत्पीड़क / दबंग", type: "correct" }
    ],
    example: "The school bully was suspended for his behaviour.",
    hin_ex: "स्कूल के दबंग को उसके व्यवहार के लिए निलंबित किया गया।",
    related: ["Oppressor", "Tyrant", "Intimidator", "Tormentor"]
  },
  {
    word: "Berserk", eng: "Completely mad or out of control", hin: "पागल / उन्मत्त", correct: "A",
    opts: [
      { l: "A", w: "Demented", d: "Suffering from mental illness; out of control", h: "पागल / उन्मत्त", type: "correct" },
      { l: "B", w: "Illogical", d: "Not sensible (unrelated)", h: "अतार्किक", type: "unrelated" },
      { l: "C", w: "Stubborn", d: "Refusing to change (unrelated)", h: "जिद्दी", type: "unrelated" },
      { l: "D", w: "Lazy", d: "Unwilling to work (unrelated)", h: "आलसी", type: "unrelated" }
    ],
    example: "He went berserk after hearing the news.",
    hin_ex: "खबर सुनकर वह पागल हो गया।",
    related: ["Demented", "Frenzied", "Manic", "Uncontrollable"]
  },
  {
    word: "Blend", eng: "To mix smoothly together", hin: "मिलाना", correct: "A",
    opts: [
      { l: "A", w: "Mix", d: "To combine different elements", h: "मिलाना", type: "correct" },
      { l: "B", w: "Boil", d: "To heat liquid to bubbling point (unrelated)", h: "उबालना", type: "unrelated" },
      { l: "C", w: "Divide", d: "To separate (opposite)", h: "विभाजित करना", type: "opposite" },
      { l: "D", w: "Disperse", d: "To scatter apart (opposite)", h: "फैलाना", type: "opposite" }
    ],
    example: "Blend the ingredients to make a smooth paste.",
    hin_ex: "एक चिकना पेस्ट बनाने के लिए सामग्री मिलाएं।",
    related: ["Mix", "Merge", "Combine", "Fuse"]
  },
  {
    word: "Bossy", eng: "Fond of giving orders; controlling", hin: "हुक्म चलाने वाला", correct: "D",
    opts: [
      { l: "A", w: "Benevolent", d: "Kind and generous (unrelated)", h: "दयालु", type: "unrelated" },
      { l: "B", w: "Sensible", d: "Wise and practical (unrelated)", h: "समझदार", type: "unrelated" },
      { l: "C", w: "Strange", d: "Unusual (unrelated)", h: "अजीब", type: "unrelated" },
      { l: "D", w: "Controlling", d: "Domineering; liking to be in charge", h: "नियंत्रण करने वाला", type: "correct" }
    ],
    example: "Her bossy attitude made it difficult to work with her.",
    hin_ex: "उसके हुक्म चलाने वाले रवैये ने उसके साथ काम करना मुश्किल बना दिया।",
    related: ["Domineering", "Controlling", "Overbearing", "Dictatorial"]
  },
  {
    word: "Bombastic", eng: "Relating to high-sounding language with little meaning", hin: "दिखावटी / आडंबरपूर्ण", correct: "B",
    opts: [
      { l: "A", w: "False", d: "Not real or genuine (close but distinct)", h: "झूठा", type: "unrelated" },
      { l: "B", w: "Pretentious", d: "Attempting to impress with inflated speech", h: "दिखावटी", type: "correct" },
      { l: "C", w: "Common", d: "Ordinary (opposite)", h: "आम", type: "opposite" },
      { l: "D", w: "Hollow", d: "Empty, without substance", h: "खोखला", type: "unrelated" }
    ],
    example: "His bombastic speech impressed no one.",
    hin_ex: "उसके आडंबरपूर्ण भाषण ने किसी को प्रभावित नहीं किया।",
    related: ["Pretentious", "Pompous", "Grandiose", "Inflated"]
  },
  {
    word: "Bind", eng: "To tie or fasten; to hold together", hin: "बाँधना", correct: "B",
    opts: [
      { l: "A", w: "Increase", d: "To make greater (unrelated)", h: "बढ़ाना", type: "unrelated" },
      { l: "B", w: "Secure", d: "To fasten firmly", h: "बाँधना / सुरक्षित करना", type: "correct" },
      { l: "C", w: "Open", d: "To unfasten (opposite)", h: "खोलना", type: "opposite" },
      { l: "D", w: "Enjoy", d: "To take pleasure in (unrelated)", h: "आनंद लेना", type: "unrelated" }
    ],
    example: "Use a rope to bind the packages together.",
    hin_ex: "पैकेज को एक साथ बाँधने के लिए रस्सी का उपयोग करें।",
    related: ["Fasten", "Tie", "Secure", "Shackle"]
  },
  {
    word: "Brevity", eng: "Concise and exact use of words", hin: "संक्षिप्तता", correct: "B",
    opts: [
      { l: "A", w: "Puzzle", d: "Something confusing (unrelated)", h: "पहेली", type: "unrelated" },
      { l: "B", w: "Conciseness", d: "The quality of being brief and clear", h: "संक्षिप्तता", type: "correct" },
      { l: "C", w: "Attire", d: "Clothing (unrelated)", h: "वस्त्र", type: "unrelated" },
      { l: "D", w: "Decrease", d: "A reduction (unrelated)", h: "कमी", type: "unrelated" }
    ],
    example: "Brevity is the soul of wit.",
    hin_ex: "संक्षिप्तता ही बुद्धिमानी की आत्मा है।",
    related: ["Conciseness", "Succinctness", "Terseness", "Shortness"]
  },
  {
    word: "Bashful", eng: "Reluctant to draw attention; shy", hin: "शर्मीला", correct: "D",
    opts: [
      { l: "A", w: "Aggressive", d: "Ready to attack (opposite)", h: "आक्रामक", type: "opposite" },
      { l: "B", w: "Sociable", d: "Enjoying the company of others (opposite)", h: "मिलनसार", type: "opposite" },
      { l: "C", w: "Stylish", d: "Fashionably elegant (unrelated)", h: "स्टाइलिश", type: "unrelated" },
      { l: "D", w: "Shy", d: "Nervous in the company of others", h: "शर्मीला", type: "correct" }
    ],
    example: "She was too bashful to speak in front of the crowd.",
    hin_ex: "वह भीड़ के सामने बोलने में बहुत शर्मीली थी।",
    related: ["Shy", "Timid", "Coy", "Reticent"]
  },
  {
    word: "Bellicose", eng: "Eager to start fights; aggressive", hin: "लड़ाकू / आक्रामक", correct: "B",
    opts: [
      { l: "A", w: "Comfortable", d: "Providing ease (opposite)", h: "आरामदायक", type: "opposite" },
      { l: "B", w: "Aggressive", d: "Ready to attack or confront", h: "आक्रामक / लड़ाकू", type: "correct" },
      { l: "C", w: "Calm", d: "Not agitated (opposite)", h: "शांत", type: "opposite" },
      { l: "D", w: "Sad", d: "Unhappy (unrelated)", h: "उदास", type: "unrelated" }
    ],
    example: "His bellicose behaviour led to many conflicts.",
    hin_ex: "उसके लड़ाकू व्यवहार ने कई संघर्षों को जन्म दिया।",
    related: ["Aggressive", "Combative", "Hostile", "Warlike"]
  },
  {
    word: "Bowdlerize", eng: "To remove objectionable content from a book", hin: "संशोधित / सेंसर करना", correct: "B",
    opts: [
      { l: "A", w: "Adulterate", d: "To make impure by adding inferior substances (unrelated)", h: "मिलावट करना", type: "unrelated" },
      { l: "B", w: "Censor", d: "To cut out inappropriate content", h: "सेंसर करना / संशोधित करना", type: "correct" },
      { l: "C", w: "Break", d: "To shatter (unrelated)", h: "तोड़ना", type: "unrelated" },
      { l: "D", w: "Abuse", d: "To use wrongly (unrelated)", h: "दुरुपयोग करना", type: "unrelated" }
    ],
    example: "The film was bowdlerized before release to suit all audiences.",
    hin_ex: "रिलीज़ से पहले फिल्म को सभी दर्शकों के लिए सेंसर किया गया।",
    related: ["Censor", "Expurgate", "Sanitize", "Edit"]
  },
  {
    word: "Bonus", eng: "An extra payment or benefit", hin: "इनाम / अतिरिक्त लाभ", correct: "B",
    opts: [
      { l: "A", w: "Terror", d: "Extreme fear (unrelated)", h: "आतंक", type: "unrelated" },
      { l: "B", w: "Reward", d: "A thing given in return for service", h: "इनाम", type: "correct" },
      { l: "C", w: "Amazing", d: "Extraordinary (unrelated)", h: "अद्भुत", type: "unrelated" },
      { l: "D", w: "Punishment", d: "Penalty (opposite)", h: "सज़ा", type: "opposite" }
    ],
    example: "Employees received a bonus for excellent performance.",
    hin_ex: "कर्मचारियों को उत्कृष्ट प्रदर्शन के लिए बोनस मिला।",
    related: ["Reward", "Incentive", "Gratuity", "Perk"]
  },
  {
    word: "Blatant", eng: "Done openly and unashamedly; obvious", hin: "स्पष्ट / खुला", correct: "C",
    opts: [
      { l: "A", w: "Loyal", d: "Faithful (unrelated)", h: "वफादार", type: "unrelated" },
      { l: "B", w: "Faithfulness", d: "Loyalty (unrelated)", h: "वफादारी", type: "unrelated" },
      { l: "C", w: "Obvious", d: "Clear and easy to see", h: "स्पष्ट / खुला", type: "correct" },
      { l: "D", w: "Honest", d: "Truthful (unrelated)", h: "ईमानदार", type: "unrelated" }
    ],
    example: "That was a blatant lie.",
    hin_ex: "यह एक स्पष्ट झूठ था।",
    related: ["Obvious", "Flagrant", "Glaring", "Outright"]
  },
  {
    word: "Bounce back", eng: "To recover quickly after a setback", hin: "वापस उछलना / पलट जाना", correct: "A",
    opts: [
      { l: "A", w: "Recoil", d: "To spring back; to recover", h: "वापस उछलना", type: "correct" },
      { l: "B", w: "Empty", d: "Having nothing inside (unrelated)", h: "खाली", type: "unrelated" },
      { l: "C", w: "Fill", d: "To put something into (opposite)", h: "भरना", type: "opposite" },
      { l: "D", w: "Claim", d: "To assert one's right (unrelated)", h: "दावा करना", type: "unrelated" }
    ],
    example: "She bounced back quickly after her illness.",
    hin_ex: "वह बीमारी के बाद जल्दी ठीक हो गई।",
    related: ["Recover", "Rebound", "Rally", "Spring back"]
  },
  {
    word: "Broke", eng: "Having no money; bankrupt", hin: "दिवालिया / कंगाल", correct: "A",
    opts: [
      { l: "A", w: "Bankrupt", d: "Having no money left", h: "दिवालिया", type: "correct" },
      { l: "B", w: "Rich", d: "Having a lot of money (opposite)", h: "अमीर", type: "opposite" },
      { l: "C", w: "Kind", d: "Caring (unrelated)", h: "दयालु", type: "unrelated" },
      { l: "D", w: "Intelligent", d: "Smart (unrelated)", h: "बुद्धिमान", type: "unrelated" }
    ],
    example: "After the business failed, he was completely broke.",
    hin_ex: "व्यापार विफल होने के बाद वह पूरी तरह कंगाल हो गया।",
    related: ["Bankrupt", "Penniless", "Insolvent", "Destitute"]
  },
  {
    word: "Bounty", eng: "A reward or payment", hin: "उदारता / दान / इनाम", correct: "A",
    opts: [
      { l: "A", w: "Benevolence", d: "Kindness and generosity", h: "उदारता / दानशीलता", type: "correct" },
      { l: "B", w: "Bravery", d: "Courageous behaviour (unrelated)", h: "साहस", type: "unrelated" },
      { l: "C", w: "Nepotism", d: "Favouring relatives (unrelated)", h: "भाई-भतीजावाद", type: "unrelated" },
      { l: "D", w: "Honour", d: "High respect (unrelated)", h: "सम्मान", type: "unrelated" }
    ],
    example: "The king offered a bounty for the capture of the thief.",
    hin_ex: "राजा ने चोर को पकड़ने के लिए इनाम की घोषणा की।",
    related: ["Reward", "Gift", "Generosity", "Benefaction"]
  },
  {
    word: "Bursar", eng: "A treasurer of a college or university", hin: "कोषाध्यक्ष", correct: "B",
    opts: [
      { l: "A", w: "Secretary", d: "An administrative assistant (unrelated)", h: "सचिव", type: "unrelated" },
      { l: "B", w: "Accountant", d: "A person who manages finances", h: "लेखाकार / कोषाध्यक्ष", type: "correct" },
      { l: "C", w: "Coach", d: "A trainer (unrelated)", h: "प्रशिक्षक", type: "unrelated" },
      { l: "D", w: "Trainer", d: "One who trains (unrelated)", h: "प्रशिक्षक", type: "unrelated" }
    ],
    example: "The bursar manages all financial matters of the college.",
    hin_ex: "कोषाध्यक्ष कॉलेज के सभी वित्तीय मामलों का प्रबंधन करता है।",
    related: ["Treasurer", "Accountant", "Finance officer", "Cashier"]
  },
  {
    word: "Bigot", eng: "A person who is intolerant of different opinions", hin: "कट्टरपंथी", correct: "B",
    opts: [
      { l: "A", w: "Liberal", d: "Open-minded; tolerant (opposite)", h: "उदार", type: "opposite" },
      { l: "B", w: "Fanatic", d: "A person with extreme and uncritical enthusiasm", h: "कट्टरपंथी", type: "correct" },
      { l: "C", w: "Thinker", d: "A person who thinks deeply (unrelated)", h: "विचारक", type: "unrelated" },
      { l: "D", w: "Leader", d: "One who leads (unrelated)", h: "नेता", type: "unrelated" }
    ],
    example: "A bigot refuses to listen to any other viewpoint.",
    hin_ex: "कट्टरपंथी किसी अन्य दृष्टिकोण को सुनने से इनकार करता है।",
    related: ["Fanatic", "Zealot", "Extremist", "Sectarian"]
  },
  {
    word: "Berate", eng: "To scold or criticise angrily", hin: "डाँटना / फटकारना", correct: "C",
    opts: [
      { l: "A", w: "Encourage", d: "To give support (opposite)", h: "प्रोत्साहित करना", type: "opposite" },
      { l: "B", w: "Praise", d: "To express approval (opposite)", h: "प्रशंसा करना", type: "opposite" },
      { l: "C", w: "Scold", d: "To rebuke sharply", h: "डाँटना / फटकारना", type: "correct" },
      { l: "D", w: "Enjoy", d: "To take pleasure in (unrelated)", h: "आनंद लेना", type: "unrelated" }
    ],
    example: "The manager berated the team for being late.",
    hin_ex: "प्रबंधक ने टीम को देर से आने पर फटकारा।",
    related: ["Scold", "Rebuke", "Reprimand", "Admonish"]
  },
  {
    word: "Betroth", eng: "To be formally engaged to be married", hin: "सगाई करना", correct: "B",
    opts: [
      { l: "A", w: "Separate", d: "To divide apart (opposite)", h: "अलग करना", type: "opposite" },
      { l: "B", w: "Engage", d: "To enter into a formal commitment to marry", h: "सगाई करना / वादा करना", type: "correct" },
      { l: "C", w: "Reject", d: "To refuse (opposite)", h: "अस्वीकार करना", type: "opposite" },
      { l: "D", w: "Divorce", d: "To legally end a marriage (opposite)", h: "तलाक देना", type: "opposite" }
    ],
    example: "They were betrothed at a young age.",
    hin_ex: "उनकी छोटी उम्र में ही सगाई हो गई थी।",
    related: ["Engage", "Pledge", "Promise", "Affiance"]
  },
  {
    word: "Baneful", eng: "Causing great distress or harm; harmful", hin: "हानिकारक", correct: "B",
    opts: [
      { l: "A", w: "Beneficial", d: "Producing good results (opposite)", h: "लाभदायक", type: "opposite" },
      { l: "B", w: "Harmful", d: "Causing damage or injury", h: "हानिकारक", type: "correct" },
      { l: "C", w: "Pleasant", d: "Agreeable (opposite)", h: "सुखद", type: "opposite" },
      { l: "D", w: "Useful", d: "Having a purpose (opposite)", h: "उपयोगी", type: "opposite" }
    ],
    example: "The baneful effects of smoking are well known.",
    hin_ex: "धूम्रपान के हानिकारक प्रभाव सर्वविदित हैं।",
    related: ["Harmful", "Destructive", "Injurious", "Pernicious"]
  },
  {
    word: "Beatitude", eng: "Perfect happiness; great blessedness", hin: "परम आनंद", correct: "A",
    opts: [
      { l: "A", w: "Bliss", d: "Perfect happiness and joy", h: "परम आनंद", type: "correct" },
      { l: "B", w: "Anxiety", d: "A feeling of worry (opposite)", h: "चिंता", type: "opposite" },
      { l: "C", w: "Pain", d: "Physical or emotional suffering (opposite)", h: "पीड़ा", type: "opposite" },
      { l: "D", w: "Fear", d: "An unpleasant emotion (opposite)", h: "डर", type: "opposite" }
    ],
    example: "He lived in a state of beatitude after retiring.",
    hin_ex: "सेवानिवृत्ति के बाद वह परम आनंद की अवस्था में जीया।",
    related: ["Bliss", "Ecstasy", "Euphoria", "Rapture"]
  },
  {
    word: "Buttress", eng: "To support or strengthen", hin: "सहारा देना / मजबूत करना", correct: "C",
    opts: [
      { l: "A", w: "Weaken", d: "To make less strong (opposite)", h: "कमज़ोर करना", type: "opposite" },
      { l: "B", w: "Damage", d: "To harm (opposite)", h: "नुकसान पहुँचाना", type: "opposite" },
      { l: "C", w: "Support", d: "To strengthen or uphold", h: "सहारा देना / मजबूत करना", type: "correct" },
      { l: "D", w: "Destroy", d: "To ruin (opposite)", h: "नष्ट करना", type: "opposite" }
    ],
    example: "He used facts to buttress his argument.",
    hin_ex: "उसने अपने तर्क को मजबूत करने के लिए तथ्यों का उपयोग किया।",
    related: ["Support", "Reinforce", "Bolster", "Strengthen"]
  },
  {
    word: "Balmy", eng: "Pleasantly warm; soothing", hin: "सुखद / सुहावना", correct: "A",
    opts: [
      { l: "A", w: "Pleasant", d: "Agreeable and enjoyable", h: "सुखद / सुहावना", type: "correct" },
      { l: "B", w: "Bitter", d: "Having a sharp unpleasant taste (opposite)", h: "कड़वा", type: "opposite" },
      { l: "C", w: "Stormy", d: "Having violent weather (opposite)", h: "तूफानी", type: "opposite" },
      { l: "D", w: "Harsh", d: "Severe, unpleasant (opposite)", h: "कठोर", type: "opposite" }
    ],
    example: "We enjoyed a balmy evening by the river.",
    hin_ex: "हमने नदी किनारे सुहावनी शाम का आनंद लिया।",
    related: ["Pleasant", "Mild", "Soothing", "Calm"]
  },
  {
    word: "Brace", eng: "To make stronger; to prepare for something difficult", hin: "मजबूत करना", correct: "B",
    opts: [
      { l: "A", w: "Weaken", d: "To make less strong (opposite)", h: "कमज़ोर करना", type: "opposite" },
      { l: "B", w: "Strengthen", d: "To make stronger", h: "मजबूत करना", type: "correct" },
      { l: "C", w: "Scatter", d: "To spread apart (unrelated)", h: "बिखेरना", type: "unrelated" },
      { l: "D", w: "Relax", d: "To become less tense (opposite)", h: "आराम करना", type: "opposite" }
    ],
    example: "He braced himself for the challenging exam.",
    hin_ex: "उसने चुनौतीपूर्ण परीक्षा के लिए खुद को मजबूत किया।",
    related: ["Strengthen", "Fortify", "Reinforce", "Steel"]
  },
  {
    word: "Barge", eng: "To move forcefully and rudely into a place", hin: "धक्का देकर घुसना", correct: "B",
    opts: [
      { l: "A", w: "Slip", d: "To slide accidentally (unrelated)", h: "फिसलना", type: "unrelated" },
      { l: "B", w: "Rush", d: "To move forcefully; to push in", h: "धक्का देकर घुसना / दौड़ना", type: "correct" },
      { l: "C", w: "Wait", d: "To stay until something happens (opposite)", h: "प्रतीक्षा करना", type: "opposite" },
      { l: "D", w: "Withdraw", d: "To pull back (opposite)", h: "पीछे हटना", type: "opposite" }
    ],
    example: "He barged into the meeting without knocking.",
    hin_ex: "वह बिना दस्तक दिए बैठक में घुस गया।",
    related: ["Rush", "Intrude", "Force", "Push in"]
  },
  {
    word: "Brigand", eng: "A robber, especially one in a gang", hin: "डाकू", correct: "D",
    opts: [
      { l: "A", w: "Hero", d: "A person who is admired (opposite)", h: "नायक", type: "opposite" },
      { l: "B", w: "Merchant", d: "A person who trades (unrelated)", h: "व्यापारी", type: "unrelated" },
      { l: "C", w: "Guard", d: "A person who protects (opposite)", h: "रक्षक", type: "opposite" },
      { l: "D", w: "Robber", d: "A person who steals", h: "डाकू / लुटेरा", type: "correct" }
    ],
    example: "The brigand robbed the merchant on the forest road.",
    hin_ex: "डाकू ने जंगल की सड़क पर व्यापारी को लूटा।",
    related: ["Robber", "Bandit", "Outlaw", "Plunderer"]
  },
  {
    word: "Bellow", eng: "To shout with a deep, loud voice", hin: "जोर से चिल्लाना", correct: "D",
    opts: [
      { l: "A", w: "Chat", d: "To talk casually (opposite)", h: "बातचीत करना", type: "opposite" },
      { l: "B", w: "Whisper", d: "To speak very softly (opposite)", h: "फुसफुसाना", type: "opposite" },
      { l: "C", w: "Listen", d: "To hear attentively (unrelated)", h: "सुनना", type: "unrelated" },
      { l: "D", w: "Roar", d: "To shout in a loud deep voice", h: "गरजना / जोर से चिल्लाना", type: "correct" }
    ],
    example: "He bellowed in anger at the poor workers.",
    hin_ex: "वह मजदूरों पर क्रोध में जोर से चिल्लाया।",
    related: ["Roar", "Shout", "Yell", "Thunder"]
  },
  {
    word: "Bifurcate", eng: "To divide into two branches", hin: "दो भागों में बाँटना", correct: "B",
    opts: [
      { l: "A", w: "Multiply", d: "To increase in number (opposite)", h: "गुणा करना", type: "opposite" },
      { l: "B", w: "Separate", d: "To divide into two parts", h: "अलग करना / दो भागों में बाँटना", type: "correct" },
      { l: "C", w: "Combine", d: "To join together (opposite)", h: "मिलाना", type: "opposite" },
      { l: "D", w: "Expand", d: "To increase in size (unrelated)", h: "विस्तार करना", type: "unrelated" }
    ],
    example: "The road bifurcates at the old banyan tree.",
    hin_ex: "सड़क पुराने बरगद के पेड़ पर दो भागों में बँट जाती है।",
    related: ["Split", "Divide", "Fork", "Branch"]
  },
  {
    word: "Benison", eng: "A blessing", hin: "आशीर्वाद", correct: "B",
    opts: [
      { l: "A", w: "Curse", d: "A solemn utterance bringing evil (opposite)", h: "अभिशाप", type: "opposite" },
      { l: "B", w: "Blessing", d: "A prayer asking for divine favour", h: "आशीर्वाद", type: "correct" },
      { l: "C", w: "Protest", d: "An expression of objection (unrelated)", h: "विरोध", type: "unrelated" },
      { l: "D", w: "Advice", d: "A recommendation (unrelated)", h: "सलाह", type: "unrelated" }
    ],
    example: "The elder gave his benison to the young couple.",
    hin_ex: "बुजुर्ग ने युवा जोड़े को आशीर्वाद दिया।",
    related: ["Blessing", "Benediction", "Grace", "Favour"]
  },
  {
    word: "Bovine", eng: "Of or relating to cattle; dull and slow-witted", hin: "सुस्त / मूर्ख जैसा", correct: "B",
    opts: [
      { l: "A", w: "Energetic", d: "Full of energy (opposite)", h: "ऊर्जावान", type: "opposite" },
      { l: "B", w: "Dull", d: "Slow-witted; lacking intelligence", h: "सुस्त / मंद", type: "correct" },
      { l: "C", w: "Sharp", d: "Quick-witted (opposite)", h: "तेज़", type: "opposite" },
      { l: "D", w: "Active", d: "Lively (opposite)", h: "सक्रिय", type: "opposite" }
    ],
    example: "His bovine expression showed he had no idea what was happening.",
    hin_ex: "उसका सुस्त चेहरा दर्शा रहा था कि उसे कुछ समझ नहीं आ रहा।",
    related: ["Dull", "Slow", "Sluggish", "Stupid"]
  },
  {
    word: "Buffoon", eng: "A ridiculous person who entertains", hin: "मूर्ख / विदूषक", correct: "B",
    opts: [
      { l: "A", w: "Wise man", d: "A knowledgeable person (opposite)", h: "बुद्धिमान", type: "opposite" },
      { l: "B", w: "Fool", d: "A silly person; one who amuses by being ridiculous", h: "मूर्ख", type: "correct" },
      { l: "C", w: "Leader", d: "One who guides (unrelated)", h: "नेता", type: "unrelated" },
      { l: "D", w: "Scholar", d: "An academic expert (opposite)", h: "विद्वान", type: "opposite" }
    ],
    example: "He acted like a buffoon to make everyone laugh.",
    hin_ex: "उसने सबको हँसाने के लिए मूर्ख जैसा अभिनय किया।",
    related: ["Fool", "Clown", "Jester", "Idiot"]
  },
  {
    word: "Bridle", eng: "To control or restrain", hin: "नियंत्रण करना", correct: "A",
    opts: [
      { l: "A", w: "Restrain", d: "To hold back; to control", h: "नियंत्रण करना / रोकना", type: "correct" },
      { l: "B", w: "Expand", d: "To grow larger (opposite)", h: "विस्तार करना", type: "opposite" },
      { l: "C", w: "Release", d: "To set free (opposite)", h: "रिहा करना", type: "opposite" },
      { l: "D", w: "Encourage", d: "To give support (opposite)", h: "प्रोत्साहित करना", type: "opposite" }
    ],
    example: "He bridled his anger during the argument.",
    hin_ex: "उसने बहस के दौरान अपने क्रोध को नियंत्रित किया।",
    related: ["Restrain", "Control", "Curb", "Check"]
  },
  {
    word: "Bilious", eng: "Affected by or relating to bad temper; irritable", hin: "चिड़चिड़ा", correct: "B",
    opts: [
      { l: "A", w: "Cheerful", d: "Noticeably happy (opposite)", h: "प्रसन्न", type: "opposite" },
      { l: "B", w: "Irritable", d: "Easily annoyed", h: "चिड़चिड़ा", type: "correct" },
      { l: "C", w: "Calm", d: "Not agitated (opposite)", h: "शांत", type: "opposite" },
      { l: "D", w: "Pleasant", d: "Agreeable (opposite)", h: "सुखद", type: "opposite" }
    ],
    example: "He was bilious and snapped at everyone.",
    hin_ex: "वह चिड़चिड़ा था और सभी पर चिल्लाया।",
    related: ["Irritable", "Grumpy", "Cantankerous", "Peevish"]
  },
  {
    word: "Bravura", eng: "Great technical skill in a performance", hin: "उत्कृष्ट कौशल", correct: "B",
    opts: [
      { l: "A", w: "Brilliance", d: "Great intelligence or skill (close but broader)", h: "प्रतिभा", type: "unrelated" },
      { l: "B", w: "Skilfulness", d: "The quality of having great skill", h: "उत्कृष्ट कौशल", type: "correct" },
      { l: "C", w: "Weakness", d: "Lack of strength (opposite)", h: "कमज़ोरी", type: "opposite" },
      { l: "D", w: "Failure", d: "Lack of success (opposite)", h: "असफलता", type: "opposite" }
    ],
    example: "The pianist played with great bravura.",
    hin_ex: "पियानो वादक ने उत्कृष्ट कौशल के साथ बजाया।",
    related: ["Brilliance", "Virtuosity", "Mastery", "Expertise"]
  },
  {
    word: "Bottleneck", eng: "A point of congestion or blockage", hin: "बाधा / रुकावट", correct: "C",
    opts: [
      { l: "A", w: "Flow", d: "Movement of liquid/things freely (opposite)", h: "प्रवाह", type: "opposite" },
      { l: "B", w: "Expansion", d: "Growth or increase (opposite)", h: "विस्तार", type: "opposite" },
      { l: "C", w: "Obstruction", d: "A thing that blocks the way", h: "बाधा / रुकावट", type: "correct" },
      { l: "D", w: "Freedom", d: "The power to act freely (opposite)", h: "स्वतंत्रता", type: "opposite" }
    ],
    example: "Traffic bottleneck caused a 2-hour delay.",
    hin_ex: "यातायात में रुकावट के कारण 2 घंटे की देरी हुई।",
    related: ["Obstruction", "Blockage", "Hindrance", "Impediment"]
  },
  {
    word: "Blitz", eng: "A sudden, energetic military attack", hin: "अचानक हमला", correct: "A",
    opts: [
      { l: "A", w: "Assault", d: "A sudden vigorous attack", h: "अचानक हमला", type: "correct" },
      { l: "B", w: "Favourable", d: "Giving advantage (unrelated)", h: "अनुकूल", type: "unrelated" },
      { l: "C", w: "Confuse", d: "To make unclear (unrelated)", h: "भ्रमित करना", type: "unrelated" },
      { l: "D", w: "Bliss", d: "Perfect happiness (unrelated)", h: "परम आनंद", type: "unrelated" }
    ],
    example: "The city was hit by an unexpected blitz.",
    hin_ex: "शहर पर एक अप्रत्याशित अचानक हमला हुआ।",
    related: ["Assault", "Attack", "Bombardment", "Raid"]
  },
  {
    word: "Borne", eng: "Carried or sustained", hin: "उठाया गया / सहा गया", correct: "A",
    opts: [
      { l: "A", w: "Carried", d: "Transported or supported", h: "उठाया गया", type: "correct" },
      { l: "B", w: "Broken", d: "Damaged (unrelated)", h: "टूटा हुआ", type: "unrelated" },
      { l: "C", w: "Hidden", d: "Kept secret (unrelated)", h: "छिपाया हुआ", type: "unrelated" },
      { l: "D", w: "Lost", d: "No longer possessed (unrelated)", h: "खोया हुआ", type: "unrelated" }
    ],
    example: "The patient bore the pain with dignity.",
    hin_ex: "मरीज़ ने गरिमा के साथ दर्द सहा।",
    related: ["Carried", "Endured", "Sustained", "Supported"]
  },
  {
    word: "Bare", eng: "Not covered; basic or simple", hin: "साधारण / खुला / नंगा", correct: "D",
    opts: [
      { l: "A", w: "Physical", d: "Related to the body (unrelated)", h: "शारीरिक", type: "unrelated" },
      { l: "B", w: "Hidden", d: "Covered or concealed (opposite)", h: "छिपा हुआ", type: "opposite" },
      { l: "C", w: "Holy", d: "Sacred (unrelated)", h: "पवित्र", type: "unrelated" },
      { l: "D", w: "Basic", d: "Fundamental; essential", h: "बुनियादी / साधारण", type: "correct" }
    ],
    example: "He shared the bare facts of the incident.",
    hin_ex: "उसने घटना के बुनियादी तथ्य साझा किए।",
    related: ["Naked", "Plain", "Exposed", "Minimal"]
  },
  {
    word: "Bestial", eng: "Savagely cruel; relating to animals", hin: "पशुवत / क्रूर", correct: "A",
    opts: [
      { l: "A", w: "Cruel", d: "Causing pain deliberately", h: "क्रूर / पशुवत", type: "correct" },
      { l: "B", w: "Greedy", d: "Excessively wanting more (unrelated)", h: "लालची", type: "unrelated" },
      { l: "C", w: "Honest", d: "Truthful (unrelated)", h: "ईमानदार", type: "unrelated" },
      { l: "D", w: "Noble", d: "Having high morals (opposite)", h: "महान", type: "opposite" }
    ],
    example: "The bestial treatment of prisoners shocked the world.",
    hin_ex: "कैदियों के साथ पशुवत व्यवहार ने दुनिया को हिला दिया।",
    related: ["Cruel", "Savage", "Brutal", "Barbaric"]
  },
  {
    word: "Bolster", eng: "To support or strengthen", hin: "मजबूत करना", correct: "A",
    opts: [
      { l: "A", w: "Strengthen", d: "To make stronger", h: "मजबूत करना", type: "correct" },
      { l: "B", w: "Weaken", d: "To make less strong (opposite)", h: "कमज़ोर करना", type: "opposite" },
      { l: "C", w: "Discourage", d: "To dishearten (opposite)", h: "हतोत्साहित करना", type: "opposite" },
      { l: "D", w: "Motivate", d: "To encourage (close but distinct)", h: "प्रेरित करना", type: "unrelated" }
    ],
    example: "The manager bolstered the team's confidence.",
    hin_ex: "प्रबंधक ने टीम का आत्मविश्वास मजबूत किया।",
    related: ["Strengthen", "Support", "Reinforce", "Prop up"]
  },
  {
    word: "Burgled", eng: "Entered illegally to commit theft", hin: "चोरी किया / लूटा", correct: "A",
    opts: [
      { l: "A", w: "Looted", d: "Stolen from using force or during chaos", h: "लूटा / चोरी किया", type: "correct" },
      { l: "B", w: "Arrived", d: "Reached a place (unrelated)", h: "पहुँचा", type: "unrelated" },
      { l: "C", w: "Burnt", d: "Set on fire (unrelated)", h: "जलाया गया", type: "unrelated" },
      { l: "D", w: "Rapid", d: "Moving quickly (unrelated)", h: "तेज़", type: "unrelated" }
    ],
    example: "Three shops were burgled overnight.",
    hin_ex: "रात भर में तीन दुकानें लूटी गईं।",
    related: ["Robbed", "Looted", "Pilfered", "Plundered"]
  },
  {
    word: "Brusque", eng: "Abrupt or offhand in manner", hin: "रूखा / अचानक", correct: "B",
    opts: [
      { l: "A", w: "Loud", d: "Making a lot of noise (unrelated)", h: "शोरगुल", type: "unrelated" },
      { l: "B", w: "Abrupt", d: "Sudden and not expected; curt", h: "रूखा / अचानक", type: "correct" },
      { l: "C", w: "Pursue", d: "To follow or chase (unrelated)", h: "पीछा करना", type: "unrelated" },
      { l: "D", w: "Brave", d: "Courageous (unrelated)", h: "बहादुर", type: "unrelated" }
    ],
    example: "His brusque manner offended many colleagues.",
    hin_ex: "उसके रूखे व्यवहार ने कई सहकर्मियों को नाराज़ किया।",
    related: ["Abrupt", "Curt", "Blunt", "Short"]
  },
  {
    word: "Bonanza", eng: "A large amount of something good", hin: "बड़ा लाभ", correct: "A",
    opts: [
      { l: "A", w: "Bonus", d: "An extra reward", h: "बड़ा लाभ / इनाम", type: "correct" },
      { l: "B", w: "Bane", d: "A cause of great distress (opposite)", h: "विपत्ति", type: "opposite" },
      { l: "C", w: "Power", d: "Strength or control (unrelated)", h: "शक्ति", type: "unrelated" },
      { l: "D", w: "Loss", d: "A disadvantage (opposite)", h: "नुकसान", type: "opposite" }
    ],
    example: "The gold discovery was a bonanza for the miners.",
    hin_ex: "सोने की खोज खनिकों के लिए बड़ा लाभ थी।",
    related: ["Windfall", "Jackpot", "Boon", "Fortune"]
  },
  {
    word: "Bonhomie", eng: "A cheerful friendliness", hin: "मित्रता / खुशमिज़ाजी", correct: "C",
    opts: [
      { l: "A", w: "Bad-natured", d: "Having a bad disposition (opposite)", h: "बुरे स्वभाव वाला", type: "opposite" },
      { l: "B", w: "Enemy", d: "An opponent (opposite)", h: "दुश्मन", type: "opposite" },
      { l: "C", w: "Friendship", d: "The state of being friends", h: "मित्रता", type: "correct" },
      { l: "D", w: "Disagreeable", d: "Unpleasant (opposite)", h: "अप्रिय", type: "opposite" }
    ],
    example: "His bonhomie made him popular with everyone.",
    hin_ex: "उसकी खुशमिज़ाजी ने उसे सभी के बीच लोकप्रिय बनाया।",
    related: ["Friendliness", "Geniality", "Warmth", "Cheerfulness"]
  },
  {
    word: "Beseech", eng: "To ask urgently and fervently", hin: "विनती करना", correct: "B",
    opts: [
      { l: "A", w: "Spoil", d: "To damage or harm (unrelated)", h: "बिगाड़ना", type: "unrelated" },
      { l: "B", w: "Request", d: "To politely ask for something", h: "विनती करना / अनुरोध करना", type: "correct" },
      { l: "C", w: "Avoid", d: "To stay away from (unrelated)", h: "बचना", type: "unrelated" },
      { l: "D", w: "Transfer", d: "To move to another place (unrelated)", h: "स्थानांतरित करना", type: "unrelated" }
    ],
    example: "She beseeched him not to leave.",
    hin_ex: "उसने उससे न जाने की विनती की।",
    related: ["Implore", "Plead", "Beg", "Entreat"]
  },
  {
    word: "Breach", eng: "An act of breaking a rule or agreement", hin: "उल्लंघन", correct: "B",
    opts: [
      { l: "A", w: "Lack", d: "A shortage (unrelated)", h: "कमी", type: "unrelated" },
      { l: "B", w: "Violation", d: "Breaking a rule or law", h: "उल्लंघन", type: "correct" },
      { l: "C", w: "Goodness", d: "The quality of being good (opposite)", h: "अच्छाई", type: "opposite" },
      { l: "D", w: "Blame", d: "Responsibility for fault (unrelated)", h: "दोष", type: "unrelated" }
    ],
    example: "It was a serious breach of trust.",
    hin_ex: "यह विश्वास का गंभीर उल्लंघन था।",
    related: ["Violation", "Infringement", "Contravention", "Transgression"]
  },
  {
    word: "Bibulous", eng: "Excessively fond of drinking alcohol", hin: "शराबी", correct: "D",
    opts: [
      { l: "A", w: "Irritable", d: "Easily annoyed (unrelated)", h: "चिड़चिड़ा", type: "unrelated" },
      { l: "B", w: "Sad", d: "Unhappy (unrelated)", h: "उदास", type: "unrelated" },
      { l: "C", w: "Sober", d: "Not drunk (opposite)", h: "शांत / नशे में नहीं", type: "opposite" },
      { l: "D", w: "Inebriated", d: "Drunk", h: "शराबी / नशे में", type: "correct" }
    ],
    example: "His bibulous habits destroyed his career.",
    hin_ex: "उसकी शराब पीने की आदत ने उसका करियर बर्बाद कर दिया।",
    related: ["Drunk", "Inebriated", "Alcoholic", "Intemperate"]
  },
  {
    word: "Behold", eng: "To observe or look at carefully", hin: "देखना", correct: "C",
    opts: [
      { l: "A", w: "Take", d: "To grasp or accept (unrelated)", h: "लेना", type: "unrelated" },
      { l: "B", w: "Bring", d: "To carry (unrelated)", h: "लाना", type: "unrelated" },
      { l: "C", w: "See", d: "To observe with the eyes", h: "देखना", type: "correct" },
      { l: "D", w: "Bend", d: "To curve (unrelated)", h: "मोड़ना", type: "unrelated" }
    ],
    example: "Behold the beauty of the mountain sunrise.",
    hin_ex: "पहाड़ के सूर्योदय की सुंदरता को देखो।",
    related: ["See", "Observe", "Witness", "View"]
  },
  {
    word: "Beckoned", eng: "Signalled someone to approach", hin: "इशारा करना", correct: "C",
    opts: [
      { l: "A", w: "Sand", d: "Granular material (unrelated)", h: "रेत", type: "unrelated" },
      { l: "B", w: "Acquit", d: "To declare not guilty (unrelated)", h: "दोषमुक्त करना", type: "unrelated" },
      { l: "C", w: "Call", d: "To summon or signal", h: "इशारा करना / बुलाना", type: "correct" },
      { l: "D", w: "Accuse", d: "To charge with wrongdoing (unrelated)", h: "आरोप लगाना", type: "unrelated" }
    ],
    example: "She beckoned him to come closer.",
    hin_ex: "उसने उसे पास आने का इशारा किया।",
    related: ["Signal", "Summon", "Gesture", "Wave"]
  },
  {
    word: "Blanket", eng: "To cover completely", hin: "ढकना / व्यापक", correct: "A",
    opts: [
      { l: "A", w: "Obtain", d: "To get or acquire (context-based)", h: "प्राप्त करना", type: "correct" },
      { l: "B", w: "Lose", d: "To cease to have (unrelated)", h: "खोना", type: "unrelated" },
      { l: "C", w: "Giving", d: "Providing (unrelated)", h: "देना", type: "unrelated" },
      { l: "D", w: "Thinking", d: "Using one's mind (unrelated)", h: "सोचना", type: "unrelated" }
    ],
    example: "A thick fog blanketed the entire city.",
    hin_ex: "घने कोहरे ने पूरे शहर को ढक लिया।",
    related: ["Cover", "Encompass", "Wrap", "Shroud"]
  },
  {
    word: "Bicker", eng: "To argue about petty things", hin: "झगड़ना", correct: "B",
    opts: [
      { l: "A", w: "Praise", d: "To express approval (opposite)", h: "प्रशंसा करना", type: "opposite" },
      { l: "B", w: "Argue", d: "To quarrel over minor matters", h: "झगड़ना", type: "correct" },
      { l: "C", w: "Agree", d: "To consent (opposite)", h: "सहमत होना", type: "opposite" },
      { l: "D", w: "Celebrate", d: "To acknowledge an occasion happily (unrelated)", h: "जश्न मनाना", type: "unrelated" }
    ],
    example: "The siblings bickered over trivial matters.",
    hin_ex: "भाई-बहन छोटी-छोटी बातों पर झगड़ते रहे।",
    related: ["Quarrel", "Squabble", "Wrangle", "Dispute"]
  },
  {
    word: "Bedazzle", eng: "To greatly impress someone", hin: "प्रभावित करना", correct: "B",
    opts: [
      { l: "A", w: "Bore", d: "To make someone uninterested (opposite)", h: "उबाना", type: "opposite" },
      { l: "B", w: "Impress", d: "To fill with admiration", h: "प्रभावित करना", type: "correct" },
      { l: "C", w: "Annoy", d: "To irritate (unrelated)", h: "परेशान करना", type: "unrelated" },
      { l: "D", w: "Disappoint", d: "To fail to fulfil expectations (opposite)", h: "निराश करना", type: "opposite" }
    ],
    example: "The magician's tricks bedazzled the audience.",
    hin_ex: "जादूगर की चालों ने दर्शकों को प्रभावित किया।",
    related: ["Impress", "Dazzle", "Amaze", "Astound"]
  },
  {
    word: "Bastion", eng: "A place that protects or defends a principle", hin: "गढ़ / सुरक्षित स्थान", correct: "A",
    opts: [
      { l: "A", w: "Shelter", d: "A place giving protection", h: "गढ़ / आश्रय", type: "correct" },
      { l: "B", w: "Attack", d: "An act of aggression (opposite)", h: "हमला", type: "opposite" },
      { l: "C", w: "Enemy", d: "An opponent (unrelated)", h: "दुश्मन", type: "unrelated" },
      { l: "D", w: "Weakness", d: "Lack of strength (opposite)", h: "कमज़ोरी", type: "opposite" }
    ],
    example: "The fort was the last bastion of the defenders.",
    hin_ex: "किला रक्षकों का आखिरी गढ़ था।",
    related: ["Stronghold", "Fortress", "Refuge", "Bulwark"]
  },
  {
    word: "Broach", eng: "To raise a subject for discussion", hin: "शुरुआत करना / छेड़ना", correct: "C",
    opts: [
      { l: "A", w: "End", d: "To finish (opposite)", h: "समाप्त करना", type: "opposite" },
      { l: "B", w: "Avoid", d: "To stay away from (opposite)", h: "बचना", type: "opposite" },
      { l: "C", w: "Introduce", d: "To bring up a topic for the first time", h: "शुरुआत करना / छेड़ना", type: "correct" },
      { l: "D", w: "Cancel", d: "To call off (opposite)", h: "रद्द करना", type: "opposite" }
    ],
    example: "He was afraid to broach the subject with his boss.",
    hin_ex: "वह अपने बॉस के साथ इस विषय को छेड़ने से डरता था।",
    related: ["Introduce", "Raise", "Bring up", "Mention"]
  },
  {
    word: "Burlesque", eng: "A comical imitation; a parody", hin: "व्यंग्यात्मक नकल / पैरोडी", correct: "B",
    opts: [
      { l: "A", w: "Tragedy", d: "A serious dramatic work (opposite)", h: "त्रासदी", type: "opposite" },
      { l: "B", w: "Imitation", d: "A copy of something done for amusement", h: "नकल / अनुकरण", type: "correct" },
      { l: "C", w: "Reality", d: "The state of things as they are (unrelated)", h: "वास्तविकता", type: "unrelated" },
      { l: "D", w: "Silence", d: "Absence of sound (unrelated)", h: "मौन", type: "unrelated" }
    ],
    example: "The show was a burlesque of political figures.",
    hin_ex: "शो राजनीतिक व्यक्तियों की व्यंग्यात्मक नकल था।",
    related: ["Parody", "Satire", "Spoof", "Caricature"]
  },
  {
    word: "Burgeon", eng: "To grow or increase rapidly", hin: "तेज़ी से बढ़ना", correct: "B",
    opts: [
      { l: "A", w: "Decline", d: "To decrease (opposite)", h: "घटना", type: "opposite" },
      { l: "B", w: "Flourish", d: "To grow rapidly and strongly", h: "तेज़ी से बढ़ना / फलना-फूलना", type: "correct" },
      { l: "C", w: "Wither", d: "To dry up (opposite)", h: "सूखना", type: "opposite" },
      { l: "D", w: "Collapse", d: "To fall apart (opposite)", h: "ढहना", type: "opposite" }
    ],
    example: "The startup burgeoned into a multinational company.",
    hin_ex: "स्टार्टअप तेज़ी से बढ़कर एक बहुराष्ट्रीय कंपनी बन गया।",
    related: ["Flourish", "Thrive", "Boom", "Expand"]
  },
  {
    word: "Brackish", eng: "Slightly salty; unpleasant", hin: "खारा", correct: "C",
    opts: [
      { l: "A", w: "Fresh", d: "Pure, not salty (opposite)", h: "ताज़ा", type: "opposite" },
      { l: "B", w: "Bitter", d: "Having a sharp, unpleasant taste (close but distinct)", h: "कड़वा", type: "unrelated" },
      { l: "C", w: "Saline", d: "Containing salt; salty", h: "खारा", type: "correct" },
      { l: "D", w: "Pure", d: "Not mixed with anything (opposite)", h: "शुद्ध", type: "opposite" }
    ],
    example: "The water in the coastal wells was brackish.",
    hin_ex: "तटीय कुओं का पानी खारा था।",
    related: ["Saline", "Salty", "Briny", "Impure"]
  },
  {
    word: "Byzantine", eng: "Excessively complicated; intricate", hin: "जटिल", correct: "B",
    opts: [
      { l: "A", w: "Simple", d: "Easy to understand (opposite)", h: "सरल", type: "opposite" },
      { l: "B", w: "Intricate", d: "Very complicated and detailed", h: "जटिल", type: "correct" },
      { l: "C", w: "Clear", d: "Easy to understand (opposite)", h: "स्पष्ट", type: "opposite" },
      { l: "D", w: "Plain", d: "Not complicated (opposite)", h: "सादा", type: "opposite" }
    ],
    example: "The tax law is too byzantine for ordinary people.",
    hin_ex: "कर कानून आम लोगों के लिए बहुत जटिल है।",
    related: ["Intricate", "Complex", "Convoluted", "Complicated"]
  },
  {
    word: "Binge", eng: "An indulgence in something to excess", hin: "अत्यधिक करना / अतिभोग", correct: "B",
    opts: [
      { l: "A", w: "Control", d: "To manage or regulate (opposite)", h: "नियंत्रण करना", type: "opposite" },
      { l: "B", w: "Excess", d: "More than what is needed", h: "अत्यधिक / अतिरेक", type: "correct" },
      { l: "C", w: "Balance", d: "An even distribution (opposite)", h: "संतुलन", type: "opposite" },
      { l: "D", w: "Restrain", d: "To hold back (opposite)", h: "नियंत्रण", type: "opposite" }
    ],
    example: "He went on a binge and ate excessively.",
    hin_ex: "वह अत्यधिक खा गया।",
    related: ["Excess", "Overindulgence", "Splurge", "Spree"]
  },
  {
    word: "Bonsai", eng: "A miniature tree grown in a container", hin: "बौना पेड़", correct: "B",
    opts: [
      { l: "A", w: "Gigantic", d: "Extremely large (opposite)", h: "विशालकाय", type: "opposite" },
      { l: "B", w: "Dwarf", d: "Smaller than normal", h: "बौना / छोटा", type: "correct" },
      { l: "C", w: "Apex", d: "The highest point (unrelated)", h: "शिखर", type: "unrelated" },
      { l: "D", w: "Energetic", d: "Full of energy (unrelated)", h: "ऊर्जावान", type: "unrelated" }
    ],
    example: "He spent years growing a beautiful bonsai tree.",
    hin_ex: "उसने वर्षों तक एक सुंदर बौना पेड़ उगाया।",
    related: ["Dwarf tree", "Miniature", "Small", "Petite"]
  }
];
