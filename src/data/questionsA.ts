import { Question } from '../types';

export const QUESTIONS_A: Question[] = [
  {
    word: "Abolish", eng: "Formally put an end to a system or practice", hin: "समाप्त करना / उन्मूलन करना", correct: "A",
    opts: [
      { l: "A", w: "Eliminate", d: "Completely remove or get rid of", h: "समाप्त करना", type: "correct" },
      { l: "B", w: "Create", d: "Bring something into existence (opposite)", h: "बनाना", type: "opposite" },
      { l: "C", w: "Support", d: "Give assistance or encouragement (unrelated)", h: "समर्थन", type: "unrelated" },
      { l: "D", w: "Promote", d: "Further the progress of (unrelated)", h: "बढ़ावा देना", type: "unrelated" }
    ],
    example: "The government decided to abolish the outdated tax law.",
    hin_ex: "सरकार ने पुराने कर कानून को समाप्त करने का निर्णय लिया।",
    related: ["Eliminate", "Annul", "Nullify", "Eradicate"]
  },
  {
    word: "Abundant", eng: "Existing or available in large quantities", hin: "प्रचुर / प्रचुर मात्रा में", correct: "C",
    opts: [
      { l: "A", w: "Scarcity", d: "The state of being scarce (opposite noun)", h: "कमी", type: "opposite" },
      { l: "B", w: "Sparse", d: "Thinly dispersed or scattered (opposite adj)", h: "विरल", type: "opposite" },
      { l: "C", w: "Plentiful", d: "Existing in great quantities", h: "प्रचुर", type: "correct" },
      { l: "D", w: "Minimal", d: "A very small amount (unrelated)", h: "न्यूनतम", type: "unrelated" }
    ],
    example: "The region is famous for its abundant natural resources.",
    hin_ex: "यह क्षेत्र अपने प्रचुर प्राकृतिक संसाधनों के लिए प्रसिद्ध है।",
    related: ["Plentiful", "Ample", "Copious", "Bountiful"]
  },
  {
    word: "Abhor", eng: "Regard with disgust and hatred", hin: "नफरत करना / घृणा करना", correct: "A",
    opts: [
      { l: "A", w: "Detest", d: "Dislike intensely", h: "घृणा करना", type: "correct" },
      { l: "B", w: "Love", d: "Feel deep affection for (opposite)", h: "प्यार करना", type: "opposite" },
      { l: "C", w: "Adore", d: "Love and respect deeply (opposite)", h: "बहुत पसंद करना", type: "opposite" },
      { l: "D", w: "Ignore", d: "Refuse to take notice of (unrelated)", h: "अनदेखा करना", type: "unrelated" }
    ],
    example: "They abhor violence in any form.",
    hin_ex: "वे किसी भी रूप में हिंसा से नफरत करते हैं।",
    related: ["Detest", "Loathe", "Despise", "Abominate"]
  },
  {
    word: "Acclaim", eng: "Praise enthusiastically and publicly", hin: "प्रशंसा करना / जयकार", correct: "B",
    opts: [
      { l: "A", w: "Blame", d: "Assign responsibility for a fault (opposite)", h: "दोष लगाना", type: "opposite" },
      { l: "B", w: "Praise", d: "Express warm approval or admiration", h: "प्रशंसा", type: "correct" },
      { l: "C", w: "Criticize", d: "Indicate the faults of (opposite)", h: "आलोचना करना", type: "opposite" },
      { l: "D", w: "Neglect", d: "Fail to care for properly (unrelated)", h: "उपेक्षा", type: "unrelated" }
    ],
    example: "The new film was met with critical acclaim.",
    hin_ex: "नई फिल्म को आलोचकों की काफी प्रशंसा मिली।",
    related: ["Praise", "Applause", "Laud", "Commendation"]
  },
  {
    word: "Acumen", eng: "The ability to make good judgments and quick decisions", hin: "कुशाग्रता / बुद्धिमानी", correct: "C",
    opts: [
      { l: "A", w: "Ignorance", d: "Lack of knowledge or information (opposite)", h: "अज्ञानता", type: "opposite" },
      { l: "B", w: "Stupidity", d: "Behavior that shows a lack of good judgment (opposite)", h: "मूर्खता", type: "opposite" },
      { l: "C", w: "Shrewdness", d: "The quality of having sharp powers of judgment", h: "कुशाग्रता / चालाकी", type: "correct" },
      { l: "D", w: "Honesty", d: "Truthfulness (unrelated)", h: "ईमानदार", type: "unrelated" }
    ],
    example: "Her business acumen helped the company double its revenue.",
    hin_ex: "उनकी व्यावसायिक कुशाग्रता ने कंपनी को अपना राजस्व दोगुना करने में मदद की।",
    related: ["Shrewdness", "Sharpness", "Astuteness", "Acuity"]
  },
  {
    word: "Adversity", eng: "A state of misfortune or difficulties", hin: "विपत्ति / कठिनाई", correct: "D",
    opts: [
      { l: "A", w: "Prosperity", d: "The state of being prosperous (opposite)", h: "समृद्धि", type: "opposite" },
      { l: "B", w: "Happiness", d: "The state of being happy (unrelated)", h: "खुशी", type: "unrelated" },
      { l: "C", w: "Progress", d: "Movement toward a destination (unrelated)", h: "प्रगति", type: "unrelated" },
      { l: "D", w: "Misfortune", d: "An unfortunate condition or event", h: "विपत्ति / दुर्भाग्य", type: "correct" }
    ],
    example: "She showed incredible courage in the face of adversity.",
    hin_ex: "उन्होंने विपत्ति के समय अविश्वसनीय साहस दिखाया।",
    related: ["Misfortune", "Hardship", "Trouble", "Distress"]
  },
  {
    word: "Affable", eng: "Friendly, good-natured, or easy to talk to", hin: "मिलनसार / सुशील", correct: "A",
    opts: [
      { l: "A", w: "Friendly", d: "Kind and pleasant", h: "मित्रवत / मिलनसार", type: "correct" },
      { l: "B", w: "Hostile", d: "Unfriendly, antagonistic (opposite)", h: "शत्रुतापूर्ण", type: "opposite" },
      { l: "C", w: "Arrogant", d: "Having an exaggerated sense of one's abilities (unrelated)", h: "अहंकारी", type: "unrelated" },
      { l: "D", w: "Reserved", d: "Slow to reveal emotions (unrelated)", h: "संकोची", type: "unrelated" }
    ],
    example: "The host was an affable man who made everyone feel welcome.",
    hin_ex: "मेजबान एक मिलनसार व्यक्ति थे जिन्होंने सभी का स्वागत किया।",
    related: ["Friendly", "Amiable", "Genial", "Cordial"]
  },
  {
    word: "Affluence", eng: "The state of having a great deal of money; wealth", hin: "अमीरी / समृद्धि", correct: "B",
    opts: [
      { l: "A", w: "Poverty", d: "The state of being extremely poor (opposite)", h: "गरीबी", type: "opposite" },
      { l: "B", w: "Wealth", d: "An abundance of valuable possessions or money", h: "धन / समृद्धि", type: "correct" },
      { l: "C", w: "Failure", d: "Lack of success (unrelated)", h: "असफलता", type: "unrelated" },
      { l: "D", w: "Influence", d: "The capacity to have an effect (unrelated)", h: "प्रभाव", type: "unrelated" }
    ],
    example: "The neighborhood was a sign of the city's growing affluence.",
    hin_ex: "वह इलाका शहर की बढ़ती अमीरी का संकेत था।",
    related: ["Wealth", "Prosperity", "Opulence", "Riches"]
  },
  {
    word: "Alleviate", eng: "Make suffering or a problem less severe", hin: "कम करना / राहत देना", correct: "D",
    opts: [
      { l: "A", w: "Aggravate", d: "Make a problem worse (opposite)", h: "बढ़ाना / गंभीर करना", type: "opposite" },
      { l: "B", w: "Enhance", d: "Intensify or increase (unrelated)", h: "सुधारना", type: "unrelated" },
      { l: "C", w: "Destroy", d: "End the existence of (unrelated)", h: "नष्ट करना", type: "unrelated" },
      { l: "D", w: "Relieve", d: "Release from distress or pain", h: "राहत देना / शांत करना", type: "correct" }
    ],
    example: "The doctor gave her medicine to alleviate the pain.",
    hin_ex: "डॉक्टर ने उसे दर्द कम करने के लिए दवा दी।",
    related: ["Relieve", "Ease", "Mitigate", "Assuage"]
  },
  {
    word: "Altruistic", eng: "Showing a disinterested and selfless concern for the well-being of others", hin: "परोपकारी", correct: "C",
    opts: [
      { l: "A", w: "Selfish", d: "Lacking consideration for others (opposite)", h: "स्वार्थी", type: "opposite" },
      { l: "B", w: "Greedy", d: "Having an excessive desire for wealth (opposite)", h: "लालची", type: "opposite" },
      { l: "C", w: "Philanthropic", d: "Seeking to promote the welfare of others", h: "परोपकारी", type: "correct" },
      { l: "D", w: "Hostile", d: "Unfriendly or antagonistic (unrelated)", h: "शत्रुतापूर्ण", type: "unrelated" }
    ],
    example: "His altruistic efforts helped build the community hospital.",
    hin_ex: "उनके परोपकारी प्रयासों से सामुदायिक अस्पताल बनाने में मदद मिली।",
    related: ["Philanthropic", "Benevolent", "Unselfish", "Charitable"]
  },
  {
    word: "Amicable", eng: "Characterized by friendliness and absence of discord", hin: "सौहार्दपूर्ण / मित्रवत", correct: "A",
    opts: [
      { l: "A", w: "Friendly", d: "Kind and pleasant", h: "मित्रवत", type: "correct" },
      { l: "B", w: "Hostile", d: "Unfriendly and combative (opposite)", h: "शत्रुतापूर्ण", type: "opposite" },
      { l: "C", w: "Anxious", d: "Feeling worry or unease (unrelated)", h: "चिंतित", type: "unrelated" },
      { l: "D", w: "Arrogant", d: "Haughty and proud (unrelated)", h: "अभिमानी", type: "unrelated" }
    ],
    example: "They reached an amicable agreement after hours of discussion.",
    hin_ex: "घंटों की चर्चा के बाद वे एक सौहार्दपूर्ण समझौते पर पहुंचे।",
    related: ["Friendly", "Peaceable", "Harmonious", "Cordial"]
  },
  {
    word: "Anarchy", eng: "A state of disorder due to absence of authority", hin: "अराजकता", correct: "C",
    opts: [
      { l: "A", w: "Order", d: "The arrangement of people or things (opposite)", h: "व्यवस्था", type: "opposite" },
      { l: "B", w: "Rule", d: "Control or government (opposite)", h: "नियम", type: "opposite" },
      { l: "C", w: "Lawlessness", d: "A state in which laws are not obeyed", h: "अराजकता / कानूनविहीनता", type: "correct" },
      { l: "D", w: "System", d: "A set of principles or procedures (unrelated)", h: "प्रणाली", type: "unrelated" }
    ],
    example: "The civil war dragged the country into utter anarchy.",
    hin_ex: "गृहयुद्ध ने देश को पूरी तरह अराजकता में धकेल दिया।",
    related: ["Lawlessness", "Disorder", "Chaos", "Nihilism"]
  },
  {
    word: "Animosity", eng: "Strong hostility or active dislike", hin: "बैर / शत्रुता", correct: "B",
    opts: [
      { l: "A", w: "Affection", d: "A gentle feeling of fondness (opposite)", h: "स्नेह", type: "opposite" },
      { l: "B", w: "Hostility", d: "Unfriendly behavior or opposition", h: "शत्रुता", type: "correct" },
      { l: "C", w: "Agreement", d: "Harmony of opinion (opposite)", h: "सहमति", type: "opposite" },
      { l: "D", w: "Honesty", d: "Truthfulness (unrelated)", h: "ईमानदारी", type: "unrelated" }
    ],
    example: "There is no personal animosity between the two rivals.",
    hin_ex: "दोनों प्रतिद्वंद्वियों के बीच कोई व्यक्तिगत बैर नहीं है।",
    related: ["Hostility", "Hatred", "Antipathy", "Ill will"]
  },
  {
    word: "Antipathy", eng: "A deep-seated feeling of aversion or dislike", hin: "घृणा / नापसंदगी", correct: "D",
    opts: [
      { l: "A", w: "Sympathy", d: "Understanding between people (opposite)", h: "सहानुभूति", type: "opposite" },
      { l: "B", w: "Affinity", d: "A natural liking or sympathy (opposite)", h: "लगाव", type: "opposite" },
      { l: "C", w: "Apathy", d: "Lack of enthusiasm or concern (unrelated)", h: "उदासीनता", type: "unrelated" },
      { l: "D", w: "Dislike", d: "A feeling of not liking someone or something", h: "नापसंदगी", type: "correct" }
    ],
    example: "His intense antipathy toward authority figures got him into trouble.",
    hin_ex: "अधिकारियों के प्रति उनकी तीव्र नापसंदगी ने उन्हें मुसीबत में डाल दिया।",
    related: ["Dislike", "Aversion", "Hostility", "Animosity"]
  },
  {
    word: "Arduous", eng: "Involving or requiring strenuous effort; difficult and tiring", hin: "कठिन / श्रमसाध्य", correct: "B",
    opts: [
      { l: "A", w: "Easy", d: "Achieved without great effort (opposite)", h: "आसान", type: "opposite" },
      { l: "B", w: "Difficult", d: "Needing much effort or skill to accomplish", h: "कठिन", type: "correct" },
      { l: "C", w: "Quick", d: "Moving fast (unrelated)", h: "तेज", type: "unrelated" },
      { l: "D", w: "Funny", d: "Causing laughter (unrelated)", h: "मजेदार", type: "unrelated" }
    ],
    example: "Mountaineering is an arduous journey that requires fitness.",
    hin_ex: "पर्वतारोहण एक कठिन यात्रा है जिसके लिए फिटनेस की आवश्यकता होती है।",
    related: ["Difficult", "Hard", "Strenuous", "Laborious"]
  },
  {
    word: "Arrogant", eng: "Having or revealing an exaggerated sense of one's own importance or abilities", hin: "घमंडी / अभिमानी", correct: "C",
    opts: [
      { l: "A", w: "Humble", d: "Having a modest view of one's importance (opposite)", h: "विनम्र", type: "opposite" },
      { l: "B", w: "Modest", d: "Unassuming in the estimation of one's abilities (opposite)", h: "सुशील", type: "opposite" },
      { l: "C", w: "Haughty", d: "Arrogantly superior and disdainful", h: "घमंडी", type: "correct" },
      { l: "D", w: "Polite", d: "Courteous and respectful (opposite)", h: "सभ्य", type: "opposite" }
    ],
    example: "No one liked the arrogant manager who never listened to anyone.",
    hin_ex: "कोई भी उस अभिमानी प्रबंधक को पसंद नहीं करता था जो किसी की बात नहीं सुनता था।",
    related: ["Haughty", "Proud", "Conceited", "Insolent"]
  },
  {
    word: "Artful", eng: "Clever or skillful, typically in a crafty or cunning way", hin: "चतुर / धूर्त", correct: "A",
    opts: [
      { l: "A", w: "Cunning", d: "Having or showing skill in achieving one's ends by deceit", h: "चालाक / धूर्त", type: "correct" },
      { l: "B", w: "Naive", d: "Showing a lack of experience or judgment (opposite)", h: "सीधा-साधा", type: "opposite" },
      { l: "C", w: "Artistic", d: "Having natural creative skill (unrelated)", h: "कलात्मक", type: "unrelated" },
      { l: "D", w: "Clumsy", d: "Awkward in movement or handling things (opposite)", h: "अनाड़ी", type: "opposite" }
    ],
    example: "The artful salesman managed to persuade us to buy the outdated product.",
    hin_ex: "चतुर विक्रेता ने हमें पुराने उत्पाद को खरीदने के लिए मना लिया।",
    related: ["Cunning", "Crafty", "Sly", "Wily"]
  },
  {
    word: "Ascetic", eng: "Characterized by severe self-discipline and abstention from all forms of indulgence", hin: "तपस्वी / संन्यासी", correct: "D",
    opts: [
      { l: "A", w: "Luxurious", d: "Extremely comfortable or elegant (opposite)", h: "विलासी", type: "opposite" },
      { l: "B", w: "Greedy", d: "Having an excessive desire for food or wealth (unrelated)", h: "लालची", type: "unrelated" },
      { l: "C", w: "Friendly", d: "Kind and pleasant (unrelated)", h: "मित्रवत", type: "unrelated" },
      { l: "D", w: "Austere", d: "Severe or strict in manner or attitude", h: "संयमी / कठोर", type: "correct" }
    ],
    example: "The monk lived an ascetic life in the remote mountains.",
    hin_ex: "तपस्वी साधु सुदूर पहाड़ों में सादा जीवन व्यतीत करते थे।",
    related: ["Austere", "Abstinent", "Hermit", "Puritanical"]
  },
  {
    word: "Assiduous", eng: "Showing great care and perseverance", hin: "मेहनती / परिश्रमी", correct: "B",
    opts: [
      { l: "A", w: "Lazy", d: "Unwilling to work or use energy (opposite)", h: "आलसी", type: "opposite" },
      { l: "B", w: "Diligent", d: "Having or showing care and conscientiousness in one's work", h: "परिश्रमी", type: "correct" },
      { l: "C", w: "Careless", d: "Not giving sufficient attention (opposite)", h: "लापरवाह", type: "opposite" },
      { l: "D", w: "Apathetic", d: "Showing or feeling no interest (opposite)", h: "उदासीन", type: "opposite" }
    ],
    example: "She was assiduous in her prep, studying six hours every day.",
    hin_ex: "वह अपनी तैयारी में परिश्रमी थी, हर दिन छह घंटे पढ़ाई करती थी।",
    related: ["Diligent", "Hardworking", "Sedulous", "Meticulous"]
  },
  {
    word: "Audacious", eng: "Showing a willingness to take surprisingly bold risks", hin: "साहसी / ढीठ", correct: "A",
    opts: [
      { l: "A", w: "Bold", d: "Fearless and daring", h: "साहसी", type: "correct" },
      { l: "B", w: "Timid", d: "Showing a lack of courage or confidence (opposite)", h: "डरपोक", type: "opposite" },
      { l: "C", w: "Polite", d: "Courteous and respectful (unrelated)", h: "सभ्य", type: "unrelated" },
      { l: "D", w: "Cautious", d: "Avoiding unnecessary risks (opposite)", h: "सावधान", type: "opposite" }
    ],
    example: "It was an audacious plan to scale the high building without ropes.",
    hin_ex: "बिना रस्सियों के ऊंची इमारत पर चढ़ने की यह एक साहसिक योजना थी।",
    related: ["Bold", "Daring", "Intrepid", "Brave"]
  },
  {
    word: "Auspicious", eng: "Conducive to success; favorable", hin: "शुभ / अनुकूल", correct: "C",
    opts: [
      { l: "A", w: "Ominous", d: "Giving the worrying impression that something bad is going to happen (opposite)", h: "अशुभ", type: "opposite" },
      { l: "B", w: "Unfortunate", d: "Unlucky (opposite)", h: "दुर्भाग्यपूर्ण", type: "opposite" },
      { l: "C", w: "Favorable", d: "Expressing approval or giving a promise of success", h: "अनुकूल / शुभ", type: "correct" },
      { l: "D", w: "Vague", d: "Uncertain or indefinite (unrelated)", h: "अस्पष्ट", type: "unrelated" }
    ],
    example: "The sunny weather was an auspicious start to their wedding day.",
    hin_ex: "धूप वाला मौसम उनकी शादी के दिन की एक शुभ शुरुआत थी।",
    related: ["Favorable", "Propitious", "Promising", "Lucky"]
  },
  {
    word: "Austere", eng: "Severe or strict in manner, attitude, or appearance", hin: "कठोर / सीधा-साधा", correct: "B",
    opts: [
      { l: "A", w: "Luxurious", d: "Comfortable and expensive (opposite)", h: "विलासी", type: "opposite" },
      { l: "B", w: "Strict", d: "Demanding that rules concerning behavior are obeyed", h: "कठोर / सख्त", type: "correct" },
      { l: "C", w: "Pleasant", d: "Giving a sense of happy satisfaction (opposite)", h: "सुखद", type: "opposite" },
      { l: "D", w: "Complex", d: "Difficult to understand (unrelated)", h: "जटिल", type: "unrelated" }
    ],
    example: "Her father was an austere man who rarely smiled.",
    hin_ex: "उनके पिता एक गंभीर व्यक्ति थे जो शायद ही कभी मुस्कुराते थे।",
    related: ["Strict", "Severe", "Stark", "Spartan"]
  },
  {
    word: "Avarice", eng: "Extreme greed for wealth or material gain", hin: "लालच / लोभ", correct: "D",
    opts: [
      { l: "A", w: "Generosity", d: "The quality of being kind and generous (opposite)", h: "उदारता", type: "opposite" },
      { l: "B", w: "Charity", d: "The voluntary giving of help (opposite)", h: "दान", type: "opposite" },
      { l: "C", w: "Poverty", d: "The state of being poor (unrelated)", h: "गरीबी", type: "unrelated" },
      { l: "D", w: "Greed", d: "Intense and selfish desire for wealth", h: "लोभ / लालच", type: "correct" }
    ],
    example: "The politician was motivated by personal avarice rather than public duty.",
    hin_ex: "राजनेता सार्वजनिक कर्तव्य के बजाय व्यक्तिगत लालच से प्रेरित था।",
    related: ["Greed", "Cupidity", "Rapacity", "Covetousness"]
  },
  {
    word: "Avid", eng: "Having or showing a keen interest in or enthusiasm for something", hin: "उत्सुक / शौकीन", correct: "A",
    opts: [
      { l: "A", w: "Eager", d: "Strongly wanting to do or have something", h: "उत्सुक / लालायित", type: "correct" },
      { l: "B", w: "Indifferent", d: "Having no particular interest or sympathy (opposite)", h: "उदासीन", type: "opposite" },
      { l: "C", w: "Apathetic", d: "Showing no enthusiasm (opposite)", h: "निरुत्साही", type: "opposite" },
      { l: "D", w: "Slow", d: "Taking a long time (unrelated)", h: "धीमा", type: "unrelated" }
    ],
    example: "He is an avid reader who finishes a book every week.",
    hin_ex: "वह एक शौकीन पाठक हैं जो हर हफ्ते एक किताब खत्म करते हैं।",
    related: ["Eager", "Enthusiastic", "Keen", "Ardent"]
  },
  {
    word: "Abstain", eng: "Formally decline to vote either for or against a proposal; refrain from", hin: "बचना / परहेज करना", correct: "C",
    opts: [
      { l: "A", w: "Indulge", d: "Allow oneself to enjoy the pleasure of (opposite)", h: "लिप्त होना", type: "opposite" },
      { l: "B", w: "Participate", d: "Take part in an action (opposite)", h: "भाग लेना", type: "opposite" },
      { l: "C", w: "Refrain", d: "Stop oneself from doing something", h: "परहेज करना / बचना", type: "correct" },
      { l: "D", w: "Consume", d: "Eat, drink, or buy (unrelated)", h: "उपभोग करना", type: "unrelated" }
    ],
    example: "The doctor advised him to abstain from alcohol.",
    hin_ex: "डॉक्टर ने उन्हें शराब से परहेज करने की सलाह दी।",
    related: ["Refrain", "Desist", "Avoid", "Eschew"]
  },
  {
    word: "Adorn", eng: "Make more beautiful or attractive", hin: "सजाना / संवारना", correct: "B",
    opts: [
      { l: "A", w: "Deface", d: "Spoil the appearance of (opposite)", h: "बिगाड़ना", type: "opposite" },
      { l: "B", w: "Decorate", d: "Make something look more attractive by adding items", h: "सजाना / सुशोभित करना", type: "correct" },
      { l: "C", w: "Simplify", d: "Make easier to understand (unrelated)", h: "सरल बनाना", type: "unrelated" },
      { l: "D", w: "Neglect", d: "Fail to care for properly (opposite)", h: "उपेक्षा करना", type: "opposite" }
    ],
    example: "The room was adorned with beautiful paintings and flowers.",
    hin_ex: "कमरे को सुंदर चित्रों और फूलों से सजाया गया था।",
    related: ["Decorate", "Beautify", "Ornament", "Embellish"]
  },
  {
    word: "Adroit", eng: "Clever or skillful in using the hands or mind", hin: "निपुण / कुशल", correct: "A",
    opts: [
      { l: "A", w: "Skilled", d: "Having or showing the knowledge or ability to do something well", h: "कुशल / निपुण", type: "correct" },
      { l: "B", w: "Clumsy", d: "Awkward in movement or handling things (opposite)", h: "अनाड़ी", type: "opposite" },
      { l: "C", w: "Ignorant", d: "Lacking knowledge (unrelated)", h: "अज्ञानी", type: "unrelated" },
      { l: "D", w: "Weak", d: "Lacking physical strength (unrelated)", h: "कमजोर", type: "unrelated" }
    ],
    example: "She was an adroit negotiator who always got what she wanted.",
    hin_ex: "वह एक कुशल वार्ताकार थीं, जिन्हें हमेशा वह मिल जाता था जो वे चाहती थीं।",
    related: ["Skilled", "Adept", "Dexterous", "Clever"]
  },
  {
    word: "Adulterate", eng: "Render something poorer in quality by adding another substance", hin: "मिलावट करना", correct: "C",
    opts: [
      { l: "A", w: "Purify", d: "Remove contaminants from (opposite)", h: "शुद्ध करना", type: "opposite" },
      { l: "B", w: "Clean", d: "Free from dirt or marks (opposite)", h: "साफ करना", type: "opposite" },
      { l: "C", w: "Contaminate", d: "Make something impure by exposure to poisonous substances", h: "दूषित करना / मिलावट करना", type: "correct" },
      { l: "D", w: "Improve", d: "Make or become better (opposite)", h: "सुधारना", type: "opposite" }
    ],
    example: "The merchant was accused of trying to adulterate the milk.",
    hin_ex: "व्यापारी पर दूध में मिलावट करने का आरोप लगा था।",
    related: ["Contaminate", "Pollute", "Defile", "Spoil"]
  },
  {
    word: "Adverse", eng: "Preventing success or development; harmful; unfavorable", hin: "प्रतिकूल / हानिकारक", correct: "D",
    opts: [
      { l: "A", w: "Beneficial", d: "Resulting in good; advantageous (opposite)", h: "लाभकारी", type: "opposite" },
      { l: "B", w: "Favorable", d: "Expressing approval or giving promise of success (opposite)", h: "अनुकूल", type: "opposite" },
      { l: "C", w: "Mild", d: "Gentle and not severe (unrelated)", h: "सौम्य", type: "unrelated" },
      { l: "D", w: "Unfavorable", d: "Expressing disapproval or not likely to lead to success", h: "प्रतिकूल / अनुपयुक्त", type: "correct" }
    ],
    example: "The project was cancelled due to adverse weather conditions.",
    hin_ex: "प्रतिकूल मौसम परिस्थितियों के कारण परियोजना रद्द कर दी गई थी।",
    related: ["Unfavorable", "Hostile", "Negative", "Harmful"]
  },
  {
    word: "Advocate", eng: "Publicly recommend or support", hin: "समर्थन करना / वकालत करना", correct: "B",
    opts: [
      { l: "A", w: "Oppose", d: "Disagree with and attempt to prevent (opposite)", h: "विरोध करना", type: "opposite" },
      { l: "B", w: "Support", d: "Give assistance or approval to", h: "समर्थन देना", type: "correct" },
      { l: "C", w: "Condemn", d: "Express complete disapproval of (opposite)", h: "निंदा करना", type: "opposite" },
      { l: "D", w: "Ignore", d: "Refuse to take notice of (unrelated)", h: "नजरअंदाज करना", type: "unrelated" }
    ],
    example: "Many heart experts advocate a low-fat organic diet.",
    hin_ex: "कई हृदय विशेषज्ञ कम वसा वाले जैविक आहार का समर्थन करते हैं।",
    related: ["Support", "Recommend", "Champion", "Propose"]
  },
  {
    word: "Alienate", eng: "Cause someone to feel isolated or estranged", hin: "अलग कर देना / विमुख करना", correct: "C",
    opts: [
      { l: "A", w: "Unite", d: "Come or bring together (opposite)", h: "एकजुट करना", type: "opposite" },
      { l: "B", w: "Attract", d: "Pull toward oneself (opposite)", h: "आकर्षित करना", type: "opposite" },
      { l: "C", w: "Estrange", d: "Cause someone to no longer be friendly", h: "विमुख करना / दूर करना", type: "correct" },
      { l: "D", w: "Identify", d: "Establish who or what something is (unrelated)", h: "पहचानना", type: "unrelated" }
    ],
    example: "His arrogant behavior tended to alienate his coworkers.",
    hin_ex: "उसके घमंडी व्यवहार ने उसके सहकर्मियों को उससे विमुख कर दिया।",
    related: ["Estrange", "Isolate", "Separate", "Divide"]
  },
  {
    word: "Allure", eng: "The quality of being powerfully and mysteriously attractive or fascinating", hin: "आकर्षण / लुभाना", correct: "A",
    opts: [
      { l: "A", w: "Attraction", d: "The action or power of evoking interest or liking", h: "आकर्षण", type: "correct" },
      { l: "B", w: "Repulsion", d: "A feeling of intense distaste or disgust (opposite)", h: "विकर्षण", type: "opposite" },
      { l: "C", w: "Ugliness", d: "The quality of being unpleasant to look at (unrelated)", h: "कुरुपता", type: "unrelated" },
      { l: "D", w: "Boredom", d: "The state of feeling weary and restless (unrelated)", h: "उबाऊपन", type: "unrelated" }
    ],
    example: "The allure of stage life proved too strong for the young actor.",
    hin_ex: "रंगमंच के जीवन का आकर्षण युवा अभिनेता के लिए बहुत मजबूत साबित हुआ।",
    related: ["Attraction", "Charm", "Fascination", "Enticement"]
  },
  {
    word: "Amplify", eng: "Increase the volume or strength of; make larger", hin: "बढ़ाना / विस्तार करना", correct: "D",
    opts: [
      { l: "A", w: "Reduce", d: "Make smaller or less in amount (opposite)", h: "कम करना", type: "opposite" },
      { l: "B", w: "Quieten", d: "Make quiet or calm (opposite)", h: "शांत करना", type: "opposite" },
      { l: "C", w: "Simplify", d: "Make easy (unrelated)", h: "सरल बनाना", type: "unrelated" },
      { l: "D", w: "Magnify", d: "Make something appear larger than it is", h: "बढ़ाना / आवर्धित करना", type: "correct" }
    ],
    example: "The speaker used an amplifier to amplify his voice.",
    hin_ex: "वक्ता ने अपनी आवाज बढ़ाने के लिए एक एम्पलीफायर का उपयोग किया।",
    related: ["Magnify", "Increase", "Expand", "Boost"]
  },
  {
    word: "Annihilate", eng: "Destroy utterly; wipe out", hin: "नष्ट कर देना / संहार करना", correct: "A",
    opts: [
      { l: "A", w: "Destroy", d: "End the existence of something by damaging it", h: "नष्ट करना", type: "correct" },
      { l: "B", w: "Preserve", d: "Keep in its original state (opposite)", h: "संरक्षित करना", type: "opposite" },
      { l: "C", w: "Create", d: "Bring into existence (opposite)", h: "बनाना", type: "opposite" },
      { l: "D", w: "Rescue", d: "Save from a dangerous situation (unrelated)", h: "बचाना", type: "unrelated" }
    ],
    example: "The atomic bomb has the power to annihilate entire cities.",
    hin_ex: "परमाणु बम में पूरे शहरों को नष्ट करने की शक्ति है।",
    related: ["Destroy", "Obliterate", "Decimate", "Eradicate"]
  },
  {
    word: "Anomaly", eng: "Something that deviates from what is standard, normal, or expected", hin: "असंगति / अपवाद", correct: "C",
    opts: [
      { l: "A", w: "Regularity", d: "The state of being regular (opposite)", h: "नियमितता", type: "opposite" },
      { l: "B", w: "Conformity", d: "Compliance with standards or laws (opposite)", h: "अनुपालन", type: "opposite" },
      { l: "C", w: "Abnormality", d: "An abnormal feature, characteristic, or occurrence", h: "असामान्यता / असंगति", type: "correct" },
      { l: "D", w: "Standard", d: "A level of quality or attainment (unrelated)", h: "मानक", type: "unrelated" }
    ],
    example: "There are a number of anomalies in the experimental results.",
    hin_ex: "प्रायोगिक परिणामों में कई असंगतियां हैं।",
    related: ["Abnormality", "Deviation", "Irregularity", "Inconsistency"]
  },
  {
    word: "Antagonize", eng: "Cause someone to become hostile", hin: "शत्रु बनाना / भड़काना", correct: "B",
    opts: [
      { l: "A", w: "Pacify", d: "Quell the anger or agitation of (opposite)", h: "शांत करना", type: "opposite" },
      { l: "B", w: "Oppose", d: "Actively resist or refuse to comply", h: "विरोध करना / शत्रुता मोल लेना", type: "correct" },
      { l: "C", w: "Befriend", d: "Act as a friend to (opposite)", h: "दोस्त बनाना", type: "opposite" },
      { l: "D", w: "Please", d: "Cause to feel happy and satisfied (opposite)", h: "प्रसन्न करना", type: "opposite" }
    ],
    example: "He did not want to antagonize his new neighbours.",
    hin_ex: "वह अपने नए पड़ोसियों को नाराज नहीं करना चाहता था।",
    related: ["Oppose", "Provoke", "Anger", "Hostilize"]
  },
  {
    word: "Apathy", eng: "Lack of interest, enthusiasm, or concern", hin: "उदासीनता", correct: "D",
    opts: [
      { l: "A", w: "Empathy", d: "The ability to understand others' feelings (unrelated)", h: "सहानुभूति", type: "unrelated" },
      { l: "B", w: "Enthusiasm", d: "Intense and eager enjoyment or interest (opposite)", h: "उत्साह", type: "opposite" },
      { l: "C", w: "Sympathy", d: "Feelings of pity and sorrow for someone (unrelated)", h: "सहानुभूति", type: "unrelated" },
      { l: "D", w: "Indifference", d: "Lack of interest, concern, or sympathy", h: "उदासीनता", type: "correct" }
    ],
    example: "Widespread apathy among voters led to a very low turnout.",
    hin_ex: "मतदाताओं में व्यापक उदासीनता के कारण मतदान बहुत कम हुआ।",
    related: ["Indifference", "Unconcern", "Lethargy", "Coolness"]
  },
  {
    word: "Appall", eng: "Greatly dismay or horrify", hin: "डराना / चकित करना", correct: "A",
    opts: [
      { l: "A", w: "Horrify", d: "Fill with horror", h: "भयभीत करना / दहलाना", type: "correct" },
      { l: "B", w: "Comfort", d: "Ease the grief or distress of (opposite)", h: "दिलासा देना", type: "opposite" },
      { l: "C", w: "Please", d: "Cause pleasure (opposite)", h: "प्रसन्न करना", type: "opposite" },
      { l: "D", w: "Encourage", d: "Give support, confidence, or hope (opposite)", h: "प्रोत्साहित करना", type: "opposite" }
    ],
    example: "The sheer scale of the ruins would appall anyone.",
    hin_ex: "खंडहरों का विशाल आकार किसी को भी दहला देगा।",
    related: ["Horrify", "Shock", "Dismay", "Outrage"]
  },
  {
    word: "Appease", eng: "Pacify or placate someone by acceding to their demands", hin: "शांत करना / खुश करना", correct: "C",
    opts: [
      { l: "A", w: "Provoke", d: "Stimulate or give rise to a strong reaction (opposite)", h: "भड़काना", type: "opposite" },
      { l: "B", w: "Anger", d: "Fill with anger (opposite)", h: "गुस्सा दिलाना", type: "opposite" },
      { l: "C", w: "Pacify", d: "Quell the anger, agitation, or excitement of", h: "शांत करना / मनाना", type: "correct" },
      { l: "D", w: "Excite", d: "Cause strong feelings of enthusiasm (unrelated)", h: "उत्तेजित करना", type: "unrelated" }
    ],
    example: "Amendments were made to appease the protesting citizens.",
    hin_ex: "प्रदर्शनकारी नागरिकों को शांत करने के लिए संशोधन किए गए थे।",
    related: ["Pacify", "Placate", "Soothe", "Mollify"]
  },
  {
    word: "Apprehensive", eng: "Anxious or fearful that something bad or unpleasant will happen", hin: "शंकित / भयभीत", correct: "A",
    opts: [
      { l: "A", w: "Anxious", d: "Experiencing worry, unease, or nervousness", h: "चिंतित / शंकित", type: "correct" },
      { l: "B", w: "Confident", d: "Feeling self-assurance (opposite)", h: "आत्मविश्वासी", type: "opposite" },
      { l: "C", w: "Bold", d: "Fearless and daring (opposite)", h: "साहसी", type: "opposite" },
      { l: "D", w: "Calm", d: "Not showing nervousness (opposite)", h: "शांत", type: "opposite" }
    ],
    example: "She felt apprehensive about starting her new job.",
    hin_ex: "वह अपनी नई नौकरी शुरू करने को लेकर आशंकित महसूस कर रही थी।",
    related: ["Anxious", "Fearful", "Uneasy", "Concerned"]
  },
  {
    word: "Archaic", eng: "Very old or old-fashioned", hin: "प्राचीन / पुराना", correct: "C",
    opts: [
      { l: "A", w: "Modern", d: "Relating to the present or recent times (opposite)", h: "आधुनिक", type: "opposite" },
      { l: "B", w: "New", d: "Produced, introduced, or discovered recently (opposite)", h: "नया", type: "opposite" },
      { l: "C", w: "Ancient", d: "Belonging to the very distant past", h: "प्राचीन", type: "correct" },
      { l: "D", w: "Fashionable", d: "Representing a popular style (unrelated)", h: "फैशनेबल", type: "unrelated" }
    ],
    example: "The company still uses an archaic computer system from the 1980s.",
    hin_ex: "कंपनी अभी भी 1980 के दशक की एक पुरानी कंप्यूटर प्रणाली का उपयोग करती है।",
    related: ["Ancient", "Antiquated", "Obsolete", "Outdated"]
  },
  {
    word: "Ardent", eng: "Very enthusiastic or passionate", hin: "उत्साही / तीव्र", correct: "B",
    opts: [
      { l: "A", w: "Cold", d: "Lacking affection or warmth (opposite)", h: "उदासीन", type: "opposite" },
      { l: "B", w: "Passionate", d: "Having, showing, or caused by strong feelings", h: "उत्साही / जुनूनी", type: "correct" },
      { l: "C", w: "Apathetic", d: "Showing no concern (opposite)", h: "निरुत्साही", type: "opposite" },
      { l: "D", w: "Timid", d: "Lacking courage (unrelated)", h: "डरपोक", type: "unrelated" }
    ],
    example: "She is an ardent supporter of environmental protection.",
    hin_ex: "वह पर्यावरण संरक्षण की प्रबल समर्थक हैं।",
    related: ["Passionate", "Fervent", "Zealous", "Eager"]
  },
  {
    word: "Articulate", eng: "Having or showing the ability to speak fluently and coherently", hin: "स्पष्ट वक्ता / सुस्पष्ट", correct: "A",
    opts: [
      { l: "A", w: "Eloquent", d: "Fluent or persuasive in speaking or writing", h: "स्पष्ट वक्ता", type: "correct" },
      { l: "B", w: "Incoherent", d: "Expressed in an incomprehensible way (opposite)", h: "अस्पष्ट", type: "opposite" },
      { l: "C", w: "Silent", d: "Not speaking (unrelated)", h: "मौन", type: "unrelated" },
      { l: "D", w: "Shy", d: "Nervous in the company of other people (unrelated)", h: "शर्मीला", type: "unrelated" }
    ],
    example: "She is an articulate speaker who expresses her points brilliantly.",
    hin_ex: "वह एक स्पष्ट वक्ता हैं जो अपने बिंदुओं को शानदार ढंग से व्यक्त करती हैं।",
    related: ["Eloquent", "Expressive", "Fluent", "Coherent"]
  },
  {
    word: "Assuage", eng: "Make an unpleasant feeling less intense", hin: "शांत करना / धीमा करना", correct: "D",
    opts: [
      { l: "A", w: "Intensify", d: "Increase in strength or severity (opposite)", h: "तीव्र करना", type: "opposite" },
      { l: "B", w: "Provoke", d: "Stimulate a strong reaction (opposite)", h: "भड़काना", type: "opposite" },
      { l: "C", w: "Worsen", d: "Make more difficult (opposite)", h: "बदतर बनाना", type: "opposite" },
      { l: "D", w: "Soothe", d: "Gently calm an unpleasant feeling", h: "शांत करना / धीमा करना", type: "correct" }
    ],
    example: "The government took steps to assuage public fears about inflation.",
    hin_ex: "सरकार ने मुद्रास्फीति के बारे में जनता के डर को शांत करने के लिए कदम उठाए।",
    related: ["Soothe", "Alleviate", "Mitigate", "Pacify"]
  },
  {
    word: "Astute", eng: "Having or showing an ability to accurately assess situations and turn this to one's advantage", hin: "चतुर / सयाना", correct: "C",
    opts: [
      { l: "A", w: "Foolish", d: "Lacking good sense or judgment (opposite)", h: "मूर्ख", type: "opposite" },
      { l: "B", w: "Naive", d: "Natural and unaffected (opposite)", h: "सीधा-साधा", type: "opposite" },
      { l: "C", w: "Shrewd", d: "Having sharp powers of judgment", h: "चतुर / कुशाग्र", type: "correct" },
      { l: "D", w: "Honest", d: "Truthful and sincere (unrelated)", h: "ईमानदार", type: "unrelated" }
    ],
    example: "An astute investor managed to make a fortune during the crash.",
    hin_ex: "एक चतुर निवेशक मंदी के दौरान भी अच्छी कमाई करने में सफल रहा।",
    related: ["Shrewd", "Sharp", "Clever", "Sagacious"]
  },
  {
    word: "Atrocity", eng: "An extremely wicked or cruel act, typically one involving physical violence", hin: "अत्याचार / क्रूरता", correct: "A",
    opts: [
      { l: "A", w: "Cruelty", d: "Behavior that causes pain or suffering to others", h: "क्रूरता", type: "correct" },
      { l: "B", w: "Kindness", d: "The quality of being friendly and considerate (opposite)", h: "दयालुता", type: "opposite" },
      { l: "C", w: "Mercy", d: "Compassion or forgiveness shown toward someone (opposite)", h: "दया", type: "opposite" },
      { l: "D", w: "Justice", d: "Just behavior or treatment (unrelated)", h: "न्याय", type: "unrelated" }
    ],
    example: "The soldiers were accused of committing atrocities against civilians.",
    hin_ex: "सैनिकों पर नागरिकों के खिलाफ अत्याचार करने का आरोप लगाया गया था।",
    related: ["Cruelty", "Outrage", "Enormity", "Barbarity"]
  },
  {
    word: "Attenuate", eng: "Reduce the force, effect, or value of", hin: "कम करना / कमजोर करना", correct: "B",
    opts: [
      { l: "A", w: "Strengthen", d: "Make stronger (opposite)", h: "मजबूत करना", type: "opposite" },
      { l: "B", w: "Weaken", d: "Make weaker or less forceful", h: "कमजोर करना", type: "correct" },
      { l: "C", w: "Expand", d: "Make larger (opposite)", h: "विस्तार करना", type: "opposite" },
      { l: "D", w: "Protect", d: "Keep safe from harm (unrelated)", h: "सुरक्षित करना", type: "unrelated" }
    ],
    example: "Earplugs will attenuate the loud noise of the machines.",
    hin_ex: "कान के प्लग मशीनों के तेज शोर को कम कर देंगे।",
    related: ["Weaken", "Reduce", "Diminish", "Dampen"]
  },
  {
    word: "Audacity", eng: "A willingness to take bold risks; rude or disrespectful behavior", hin: "साहस / ढिठाई", correct: "D",
    opts: [
      { l: "A", w: "Politeness", d: "Respectful and considerate behavior (opposite)", h: "नम्रता", type: "opposite" },
      { l: "B", w: "Fear", d: "An unpleasant emotion caused by threat (opposite)", h: "डर", type: "opposite" },
      { l: "C", w: "Shyness", d: "Feeling nervous in social situations (opposite)", h: "संकोच", type: "opposite" },
      { l: "D", w: "Boldness", d: "Daring or courageous behavior; impudence", h: "साहस / ढिठाई", type: "correct" }
    ],
    example: "She had the audacity to suggest that he was lying.",
    hin_ex: "उसमें यह आरोप लगाने की ढिठाई थी कि वह झूठ बोल रहा था।",
    related: ["Boldness", "Daring", "Temerity", "Impudence"]
  },
  {
    word: "Augment", eng: "Make something greater by adding to it; increase", hin: "बढ़ाना / वृद्धि करना", correct: "A",
    opts: [
      { l: "A", w: "Increase", d: "Become or make greater in size or amount", h: "बढ़ाना / वृद्धि करना", type: "correct" },
      { l: "B", w: "Decrease", d: "Make or become smaller (opposite)", h: "कम करना", type: "opposite" },
      { l: "C", w: "Divide", d: "Separate into parts (unrelated)", h: "विभाजित करना", type: "unrelated" },
      { l: "D", w: "Neglect", d: "Fail to care for (unrelated)", h: "उपेक्षा", type: "unrelated" }
    ],
    example: "He took a second job to augment his family income.",
    hin_ex: "उसने अपने परिवार की आय बढ़ाने के लिए दूसरी नौकरी की।",
    related: ["Increase", "Supplement", "Expand", "Boost"]
  },
  {
    word: "Averse", eng: "Having a strong dislike of or opposition to something", hin: "प्रतिकूल / अनिच्छुक", correct: "B",
    opts: [
      { l: "A", w: "Eager", d: "Keenly interested (opposite)", h: "उत्सुक", type: "opposite" },
      { l: "B", w: "Opposed", d: "Disapproving of or preventing something", h: "अनिच्छुक / विरोधी", type: "correct" },
      { l: "C", w: "Friendly", d: "Kind and pleasant (unrelated)", h: "मित्रवत", type: "unrelated" },
      { l: "D", w: "Capable", d: "Able to achieve (unrelated)", h: "सक्षम", type: "unrelated" }
    ],
    example: "He was not averse to taking reasonable business risks.",
    hin_ex: "वह उचित व्यावसायिक जोखिम लेने के विरोधी नहीं थे।",
    related: ["Opposed", "Reluctant", "Loath", "Hostile"]
  },
  {
    word: "Apex", eng: "The highest point of something", hin: "शिखर / चोटी", correct: "C",
    opts: [
      { l: "A", w: "Base", d: "The lowest part (opposite)", h: "आधार", type: "opposite" },
      { l: "B", w: "Bottom", d: "The lowest point (opposite)", h: "तल", type: "opposite" },
      { l: "C", w: "Summit", d: "The highest point of a hill or mountain", h: "शिखर", type: "correct" },
      { l: "D", w: "Middle", d: "The center point (unrelated)", h: "मध्य", type: "unrelated" }
    ],
    example: "The climber finally reached the apex of the mountain.",
    hin_ex: "पर्वतारोही आखिरकार पहाड़ के शिखर पर पहुंच गया।",
    related: ["Summit", "Peak", "Zenith", "Pinnacle"]
  },
  {
    word: "Absurd", eng: "Wildly unreasonable, illogical, or inappropriate", hin: "बेतुका / हास्यास्पद", correct: "B",
    opts: [
      { l: "A", w: "Sensible", d: "Showing good judgment (opposite)", h: "समझदार", type: "opposite" },
      { l: "B", w: "Ridiculous", d: "Deserving or inviting derision or mockery", h: "हास्यास्पद / बेतुका", type: "correct" },
      { l: "C", w: "Logical", d: "Based on clear reasoning (opposite)", h: "तार्किक", type: "opposite" },
      { l: "D", w: "Serious", d: "Solemn or thoughtful (unrelated)", h: "गंभीर", type: "unrelated" }
    ],
    example: "It is absurd to suggest that he did this on purpose.",
    hin_ex: "यह सोचना बेतुका है कि उसने यह जानबूझकर किया था।",
    related: ["Ridiculous", "Preposterous", "Ludicrous", "Foolish"]
  },
  {
    word: "Accede", eng: "Agree to a demand, request, or treaty", hin: "मान लेना / सहमत होना", correct: "A",
    opts: [
      { l: "A", w: "Consent", d: "Give permission or agree to do something", h: "सहमत होना", type: "correct" },
      { l: "B", w: "Refuse", d: "Decline to accept or give (opposite)", h: "अस्वीकार करना", type: "opposite" },
      { l: "C", w: "Oppose", d: "Actively resist (opposite)", h: "विरोध करना", type: "opposite" },
      { l: "D", w: "Dismay", d: "Cause concern (unrelated)", h: "बेचैन करना", type: "unrelated" }
    ],
    example: "The authorities decided to accede to the demands of the strikers.",
    hin_ex: "अधिकारियों ने हड़तालियों की मांगों को मान लेने का फैसला किया।",
    related: ["Consent", "Agree", "Comply", "Assent"]
  },
  {
    word: "Accost", eng: "Approach and address someone boldly or aggressively", hin: "टोकना / भाषण करना", correct: "C",
    opts: [
      { l: "A", w: "Avoid", d: "Stay away from (opposite)", h: "बचना", type: "opposite" },
      { l: "B", w: "Ignore", d: "Fail to notice (opposite)", h: "नजरअंदाज करना", type: "opposite" },
      { l: "C", w: "Address", d: "Speak to or direct a comment to", h: "टोकना / संबोधित करना", type: "correct" },
      { l: "D", w: "Support", d: "Give help to (unrelated)", h: "समर्थन देना", type: "unrelated" }
    ],
    example: "He was accosted by three strangers demanding money.",
    hin_ex: "तीन अजनबियों ने पैसे की मांग करते हुए उसे रोका।",
    related: ["Address", "Approach", "Confront", "Waylay"]
  },
  {
    word: "Acquiesce", eng: "Accept something reluctantly but without protest", hin: "मौन सहमति देना", correct: "B",
    opts: [
      { l: "A", w: "Dissent", d: "Hold or express opinions variance with those common (opposite)", h: "असहमत होना", type: "opposite" },
      { l: "B", w: "Comply", d: "Act in accordance with a wish or command", h: "बात मान लेना / पालन करना", type: "correct" },
      { l: "C", w: "Protest", d: "Express objection (opposite)", h: "विरोध करना", type: "opposite" },
      { l: "D", w: "Decline", d: "Politely refuse (opposite)", h: "अस्वीकार करना", type: "opposite" }
    ],
    example: "He will acquiesce to the decision of the majority.",
    hin_ex: "वह बहुमत के निर्णय को मौन सहमति देगा।",
    related: ["Comply", "Agree", "Accept", "Concede"]
  },
  {
    word: "Acrid", eng: "Having an irritatingly strong and unpleasant taste or smell", hin: "तीखा / कड़वा", correct: "D",
    opts: [
      { l: "A", w: "Sweet", d: "Having the pleasant taste of sugar (opposite)", h: "मीठा", type: "opposite" },
      { l: "B", w: "Mild", d: "Not sharp (opposite)", h: "हल्का", type: "opposite" },
      { l: "C", w: "Fragrant", d: "Having a pleasant smell (opposite)", h: "सुगंधित", type: "opposite" },
      { l: "D", w: "Pungent", d: "Having a sharply strong taste or smell", h: "तीखा / तीव्र", type: "correct" }
    ],
    example: "The acrid smoke from the burning tires filled the air.",
    hin_ex: "जलते टायरों से निकला तीखा धुआं हवा में भर गया।",
    related: ["Pungent", "Bitter", "Sharp", "Caustic"]
  },
  {
    word: "Acrimonious", eng: "Angry and bitter, typically of a speech or discussion", hin: "कटु / कटुतापूर्ण", correct: "A",
    opts: [
      { l: "A", w: "Bitter", d: "Exhibiting strong animosity or harshness", h: "कटु / कड़वा", type: "correct" },
      { l: "B", w: "Harmonious", d: "Free from disagreement (opposite)", h: "सामंजस्यपूर्ण", type: "opposite" },
      { l: "C", w: "Polite", d: "Courteous (opposite)", h: "विनम्र", type: "opposite" },
      { l: "D", w: "Friendly", d: "Amiable (opposite)", h: "मित्रवत", type: "opposite" }
    ],
    example: "The meeting ended with an acrimonious debate about funding.",
    hin_ex: "बैठक वित्तपोषण को लेकर कटु बहस के साथ समाप्त हुई।",
    related: ["Bitter", "Rancorous", "Caustic", "Sarcastic"]
  },
  {
    word: "Acute", eng: "Present or experienced to a severe or intense degree; sharp-witted", hin: "तीव्र / कुशाग्र", correct: "C",
    opts: [
      { l: "A", w: "Mild", d: "Not severe (opposite)", h: "हल्का", type: "opposite" },
      { l: "B", w: "Dull", d: "Lacking interest or sharpness (opposite)", h: "मंद", type: "opposite" },
      { l: "C", w: "Sharp", d: "Having a thin edge; intellectual penetration", h: "तीव्र / कुशाग्र", type: "correct" },
      { l: "D", w: "Chronic", d: "Persisting for a long time (unrelated)", h: "दीर्घकालिक", type: "unrelated" }
    ],
    example: "There is an acute shortage of drinking water in the region.",
    hin_ex: "क्षेत्र में पीने के पानी की भारी (तीव्र) कमी है।",
    related: ["Sharp", "Severe", "Intense", "Astute"]
  },
  {
    word: "Adamant", eng: "Refusing to be persuaded or to change one's mind", hin: "अटल / जिद्दी", correct: "B",
    opts: [
      { l: "A", w: "Flexible", d: "Ready and able to change (opposite)", h: "लचीला", type: "opposite" },
      { l: "B", w: "Stubborn", d: "Determined not to change one's attitude", h: "जिद्दी / अटल", type: "correct" },
      { l: "C", w: "Yielding", d: "Compliant (opposite)", h: "मानने वाला", type: "opposite" },
      { l: "D", w: "Weak", d: "Lacking strength (opposite)", h: "कमजोर", type: "opposite" }
    ],
    example: "She was adamant that she would not sign the agreement.",
    hin_ex: "वह अड़ी हुई थी कि वह समझौते पर हस्ताक्षर नहीं करेगी।",
    related: ["Stubborn", "Unyielding", "Firm", "Obdurate"]
  },
  {
    word: "Adhere", eng: "Believe in and follow the practices of; stick fast to", hin: "पालन करना / चिपकना", correct: "C",
    opts: [
      { l: "A", w: "Separate", d: "Divide or disconnect (opposite)", h: "अलग करना", type: "opposite" },
      { l: "B", w: "Violate", d: "Break a rule (opposite)", h: "उल्लंघन करना", type: "opposite" },
      { l: "C", w: "Comply", d: "Act in accordance with a command or rule", h: "अनुपालन करना", type: "correct" },
      { l: "D", w: "Abandon", d: "Give up completely (opposite)", h: "छोड़ देना", type: "opposite" }
    ],
    example: "All members must adhere to the rules of the club.",
    hin_ex: "सभी सदस्यों को क्लब के नियमों का पालन करना चाहिए।",
    related: ["Comply", "Follow", "Stick", "Cleave"]
  },
  {
    word: "Admonish", eng: "Warn or reprimand someone firmly", hin: "धिक्कारना / चेतावनी देना", correct: "D",
    opts: [
      { l: "A", w: "Praise", d: "Express approval (opposite)", h: "प्रशंसा करना", type: "opposite" },
      { l: "B", w: "Approve", d: "Accept as satisfactory (opposite)", h: "स्वीकार करना", type: "opposite" },
      { l: "C", w: "Encourage", d: "Give support (opposite)", h: "प्रोत्साहित करना", type: "opposite" },
      { l: "D", w: "Reprimand", d: "A formal expression of disapproval", h: "फटकार लगाना", type: "correct" }
    ],
    example: "The teacher admonished the boy for being late again.",
    hin_ex: "शिक्षक ने लड़के को फिर से देर से आने पर फटकार लगाई।",
    related: ["Reprimand", "Scold", "Warn", "Chide"]
  },
  {
    word: "Adept", eng: "Very skilled or proficient at something", hin: "निपुण / पारंगत", correct: "A",
    opts: [
      { l: "A", w: "Proficient", d: "Competent or skilled in doing or using something", h: "निपुण / कुशल", type: "correct" },
      { l: "B", w: "Incompetent", d: "Not having the skills (opposite)", h: "अयोग्य", type: "opposite" },
      { l: "C", w: "Clumsy", d: "Awkward (opposite)", h: "अनाड़ी", type: "opposite" },
      { l: "D", w: "Amateur", d: "Engaging on an unpaid basis (unrelated)", h: "नौसिखिया", type: "unrelated" }
    ],
    example: "He is adept at handling difficult financial situations.",
    hin_ex: "वह कठिन वित्तीय स्थितियों से निपटने में निपुण हैं।",
    related: ["Proficient", "Skilled", "Expert", "Adroit"]
  },
  {
    word: "Amalgamate", eng: "Combine or unite to form one organization or structure", hin: "मिश्रित करना / एक करना", correct: "C",
    opts: [
      { l: "A", w: "Separate", d: "Split or divide (opposite)", h: "अलग करना", type: "opposite" },
      { l: "B", w: "Divide", d: "Split into parts (opposite)", h: "बांटना", type: "opposite" },
      { l: "C", w: "Blend", d: "Mix together different elements", h: "मिलाना / मिश्रण करना", type: "correct" },
      { l: "D", w: "Isolate", d: "Place apart (opposite)", h: "अलग रखना", type: "opposite" }
    ],
    example: "The two schools decided to amalgamate into a single institution.",
    hin_ex: "दोनों स्कूलों ने एक संस्था में विलय करने का फैसला किया।",
    related: ["Blend", "Merge", "Combine", "Unite"]
  },
  {
    word: "Ambiguous", eng: "Open to more than one interpretation; not having one obvious meaning", hin: "अस्पष्ट / द्विअर्थी", correct: "B",
    opts: [
      { l: "A", w: "Clear", d: "Easy to perceive or understand (opposite)", h: "स्पष्ट", type: "opposite" },
      { l: "B", w: "Vague", d: "Thinking or communicating in an unfocused way", h: "अस्पष्ट / गोलमोल", type: "correct" },
      { l: "C", w: "Definite", d: "Clearly stated (opposite)", h: "निश्चित", type: "opposite" },
      { l: "D", w: "Certain", d: "Having no doubt (opposite)", h: "निश्चित", type: "opposite" }
    ],
    example: "The wording of the agreement is highly ambiguous.",
    hin_ex: "समझौते की भाषा अत्यधिक अस्पष्ट है।",
    related: ["Vague", "Equivocal", "Unclear", "Obscure"]
  },
  {
    word: "Ameliorate", eng: "Make something bad or unsatisfactory better", hin: "सुधारना / बेहतर करना", correct: "D",
    opts: [
      { l: "A", w: "Worsen", d: "Make worse (opposite)", h: "बदतर बनाना", type: "opposite" },
      { l: "B", w: "Damage", d: "Harm or spoil (opposite)", h: "नुकसान पहुंचाना", type: "opposite" },
      { l: "C", w: "Destroy", d: "End the existence of (unrelated)", h: "नष्ट करना", type: "unrelated" },
      { l: "D", w: "Improve", d: "Make or become better", h: "सुधारना / बेहतर बनाना", type: "correct" }
    ],
    example: "The reform did much to ameliorate living standards.",
    hin_ex: "सुधार ने जीवन स्तर को बेहतर बनाने में बहुत काम किया।",
    related: ["Improve", "Better", "Enhance", "Mitigate"]
  },
  {
    word: "Amenable", eng: "Open and responsive to suggestion; easily persuaded or controlled", hin: "उत्तरदायी / आज्ञाकारी", correct: "A",
    opts: [
      { l: "A", w: "Agreeable", d: "Quite willing to acquiesce or comply", h: "सहमत होने योग्य", type: "correct" },
      { l: "B", w: "Stubborn", d: "Determined not to change (opposite)", h: "जिद्दी", type: "opposite" },
      { l: "C", w: "Hostile", d: "Antagonistic (opposite)", h: "शत्रुतापूर्ण", type: "opposite" },
      { l: "D", w: "Averse", d: "Reluctant (unrelated)", h: "अनिच्छुक", type: "unrelated" }
    ],
    example: "They found the coordinator amenable to the proposed changes.",
    hin_ex: "उन्होंने समन्वयक को प्रस्तावित परिवर्तनों के लिए उत्तरदायी पाया।",
    related: ["Agreeable", "Compliant", "Responsive", "Docile"]
  },
  {
    word: "Ample", eng: "Enough or more than enough; plentiful", hin: "प्रचुर / पर्याप्त", correct: "C",
    opts: [
      { l: "A", w: "Meager", d: "Lacking in quantity or quality (opposite)", h: "अल्प", type: "opposite" },
      { l: "B", w: "Scarce", d: "Insufficient for the demand (opposite)", h: "दुर्लभ", type: "opposite" },
      { l: "C", w: "Plentiful", d: "Abundant; existing in great quantities", h: "प्रचुर / पर्याप्त", type: "correct" },
      { l: "D", w: "Small", d: "Size below average (unrelated)", h: "छोटा", type: "unrelated" }
    ],
    example: "There is ample time for discussion after the lecture.",
    hin_ex: "व्याख्यान के बाद चर्चा के लिए पर्याप्त समय है।",
    related: ["Plentiful", "Abundant", "Copious", "Sufficient"]
  },
  {
    word: "Amulet", eng: "An ornament or small piece of jewelry thought to give protection against evil", hin: "ताबीज", correct: "B",
    opts: [
      { l: "A", w: "Weapon", d: "A tool used for harm (unrelated)", h: "हथियार", type: "unrelated" },
      { l: "B", w: "Charm", d: "An object believed to bring good luck or protection", h: "मंत्र-पूत ताबीज", type: "correct" },
      { l: "C", w: "Danger", d: "The possibility of suffering harm (opposite)", h: "खतरा", type: "opposite" },
      { l: "D", w: "Poison", d: "A substance causing death (unrelated)", h: "जहर", type: "unrelated" }
    ],
    example: "She wore an amulet around her neck to ward off evil spirits.",
    hin_ex: "बुरी आत्माओं से बचने के लिए उसने अपने गले में ताबीज पहना था।",
    related: ["Charm", "Talisman", "Phylactery"]
  },
  {
    word: "Anachronism", eng: "A thing belonging or appropriate to a period other than that in which it exists", hin: "कालभ्रम / असंगति", correct: "A",
    opts: [
      { l: "A", w: "Misplacement", d: "Putting something in the wrong place or time", h: "कालदोष / गलत स्थान पर होना", type: "correct" },
      { l: "B", w: "History", d: "The study of past events (unrelated)", h: "इतिहास", type: "unrelated" },
      { l: "C", w: "Sync", d: "Coordinated timing (opposite)", h: "समकालिकता", type: "opposite" },
      { l: "D", w: "Future", d: "Time that is to come (unrelated)", h: "भविष्य", type: "unrelated" }
    ],
    example: "The use of a smartphone in a medieval movie is a clear anachronism.",
    hin_ex: "मध्ययुगीन फिल्म में स्मार्टफोन का उपयोग एक स्पष्ट कालभ्रम है।",
    related: ["Misplacement", "Solecism", "Incongruity"]
  },
  {
    word: "Analogous", eng: "Comparable in certain respects, typically in a way which makes clearer the nature of things", hin: "समान / अनुरूप", correct: "D",
    opts: [
      { l: "A", w: "Opposite", d: "Contradictory (opposite)", h: "विपरीत", type: "opposite" },
      { l: "B", w: "Disparate", d: "Essentially different in kind (opposite)", h: "भिन्न", type: "opposite" },
      { l: "C", w: "Distant", d: "Far away (unrelated)", h: "दूर", type: "unrelated" },
      { l: "D", w: "Comparable", d: "Able to be likened to another; similar", h: "समान / तुलनीय", type: "correct" }
    ],
    example: "The wing of a bird is analogous to the arm of a human.",
    hin_ex: "पक्षी का पंख मनुष्य की भुजा के समान होता है।",
    related: ["Comparable", "Similar", "Parallel", "Correlative"]
  },
  {
    word: "Anguish", eng: "Severe mental or physical pain or suffering", hin: "पीड़ा / अत्यंत कष्ट", correct: "C",
    opts: [
      { l: "A", w: "Joy", d: "A feeling of great pleasure and happiness (opposite)", h: "खुशी", type: "opposite" },
      { l: "B", w: "Comfort", d: "A state of physical ease (opposite)", h: "आराम", type: "opposite" },
      { l: "C", w: "Agony", d: "Extreme physical or mental suffering", h: "तीव्र वेदना / कष्ट", type: "correct" },
      { l: "D", w: "Peace", d: "Freedom from disturbance (opposite)", h: "शांति", type: "opposite" }
    ],
    example: "He cried out in anguish when he heard the tragic news.",
    hin_ex: "दुखद खबर सुनकर वह दर्द (पीड़ा) से चिल्ला उठा।",
    related: ["Agony", "Pain", "Suffering", "Torment"]
  },
  {
    word: "Annex", eng: "Append or add as an extra or subordinate part, especially to a document or territory", hin: "हड़प लेना / जोड़ना", correct: "A",
    opts: [
      { l: "A", w: "Attach", d: "Join or fasten something to something else", h: "जोड़ना / मिलाना", type: "correct" },
      { l: "B", w: "Separate", d: "Disconnect (opposite)", h: "अलग करना", type: "opposite" },
      { l: "C", w: "Relinquish", d: "Give up (opposite)", h: "त्यागना", type: "opposite" },
      { l: "D", w: "Return", d: "Give back (unrelated)", h: "लौटाना", type: "unrelated" }
    ],
    example: "The empire chose to annex the small bordering state.",
    hin_ex: "साम्राज्य ने छोटे सीमावर्ती राज्य को अपने अधीन करने (हड़पने) का फैसला किया।",
    related: ["Attach", "Append", "Acquire", "Appropriate"]
  },
  {
    word: "Anomalous", eng: "Deviating from what is standard, normal, or expected", hin: "असामान्य / नियमविरुद्ध", correct: "B",
    opts: [
      { l: "A", w: "Normal", d: "Conforming to a standard (opposite)", h: "सामान्य", type: "opposite" },
      { l: "B", w: "Abnormal", d: "Deviating from what is normal or average", h: "असामान्य", type: "correct" },
      { l: "C", w: "Typical", d: "Characteristic of a particular person or thing (opposite)", h: "विशिष्ट", type: "opposite" },
      { l: "D", w: "Common", d: "Occurring frequently (opposite)", h: "आम", type: "opposite" }
    ],
    example: "He was placed in an anomalous position of holding two conflicting posts.",
    hin_ex: "उन्हें दो परस्पर विरोधी पदों को संभालने की एक असामान्य स्थिति में रखा गया था।",
    related: ["Abnormal", "Irregular", "Atypical", "Inconsistent"]
  },
  {
    word: "Antithesis", eng: "A person or thing that is the direct opposite of someone or something else", hin: "विलोम / प्रतिपक्ष", correct: "C",
    opts: [
      { l: "A", w: "Similarity", d: "The state of being similar (opposite)", h: "समानता", type: "opposite" },
      { l: "B", w: "Analogy", d: "A comparison between things (unrelated)", h: "सादृश्य", type: "unrelated" },
      { l: "C", w: "Opposite", d: "A person or thing that is totally different", h: "बिल्कुल विपरीत", type: "correct" },
      { l: "D", w: "Synthesis", d: "The combination of ideas (opposite)", h: "संश्लेषण", type: "opposite" }
    ],
    example: "Love is the antithesis of selfishness.",
    hin_ex: "प्रेम स्वार्थ का बिल्कुल विपरीत है।",
    related: ["Opposite", "Contrast", "Inverse", "Converse"]
  },
  {
    word: "Aptitude", eng: "A natural ability to do something", hin: "योग्यता / कौशल", correct: "B",
    opts: [
      { l: "A", w: "Inability", d: "Lack of strength or skill (opposite)", h: "अक्षमता", type: "opposite" },
      { l: "B", w: "Talent", d: "Natural aptitude or skill", h: "योग्यता / प्रतिभा", type: "correct" },
      { l: "C", w: "Ignorance", d: "Lack of knowledge (unrelated)", h: "अज्ञानता", type: "unrelated" },
      { l: "D", w: "Dislike", d: "A feeling of aversion (unrelated)", h: "नापसंदगी", type: "unrelated" }
    ],
    example: "He showed an extraordinary aptitude for mathematics at an early age.",
    hin_ex: "उन्होंने कम उम्र में ही गणित के प्रति असाधारण योग्यता दिखाई।",
    related: ["Talent", "Ability", "Capacitance", "Skill"]
  },
  {
    word: "Arbitrary", eng: "Based on random choice or personal whim, rather than any reason or system", hin: "मनमाना / स्वेच्छाचारी", correct: "D",
    opts: [
      { l: "A", w: "Rational", d: "Based on reason or logic (opposite)", h: "तार्किक", type: "opposite" },
      { l: "B", w: "Systematic", d: "Done according to a plan (opposite)", h: "व्यवस्थित", type: "opposite" },
      { l: "C", w: "Fair", d: "Just and unbiased (opposite)", h: "निष्पक्ष", type: "opposite" },
      { l: "D", w: "Random", d: "Made or done without method or conscious decision", h: "मनमाना / अनियमित", type: "correct" }
    ],
    example: "The committee's decision seemed completely arbitrary.",
    hin_ex: "समिति का निर्णय पूरी तरह मनमाना लग रहा था।",
    related: ["Random", "Whimsical", "Capricious", "Erratic"]
  },
  {
    word: "Arcane", eng: "Understood by few; mysterious or secret", hin: "रहस्यमयी / गुप्त", correct: "A",
    opts: [
      { l: "A", w: "Mysterious", d: "Difficult or impossible to understand or explain", h: "रहस्यमयी", type: "correct" },
      { l: "B", w: "Common", d: "Known by everyone (opposite)", h: "सामान्य", type: "opposite" },
      { l: "C", w: "Simple", d: "Easy to understand (opposite)", h: "सरल", type: "opposite" },
      { l: "D", w: "Public", d: "Open to view (opposite)", h: "सार्वजनिक", type: "opposite" }
    ],
    example: "The book is filled with arcane details about ancient rituals.",
    hin_ex: "यह पुस्तक प्राचीन अनुष्ठानों के बारे में गुप्त (रहस्यमयी) विवरणों से भरी है।",
    related: ["Mysterious", "Secret", "Esoteric", "Recondite"]
  },
  {
    word: "Archetype", eng: "A very typical example of a certain person or thing; an original model", hin: "मूलरूप / आदर्श नमूना", correct: "B",
    opts: [
      { l: "A", w: "Copy", d: "A thing made to look exactly like another (opposite)", h: "नकल", type: "opposite" },
      { l: "B", w: "Prototype", d: "A first or preliminary model of something", h: "मूलरूप / प्रोटोटाइप", type: "correct" },
      { l: "C", w: "Derivative", d: "Imitative of another's work (opposite)", h: "व्युत्पन्न", type: "opposite" },
      { l: "D", w: "Ending", d: "The final part (unrelated)", h: "अंत", type: "unrelated" }
    ],
    example: "He is the archetype of the successful modern businessman.",
    hin_ex: "वह सफल आधुनिक व्यवसायी के आदर्श नमूने हैं।",
    related: ["Prototype", "Model", "Pattern", "Exemplar"]
  },
  {
    word: "Arrogance", eng: "The quality of being arrogant; overbearing pride", hin: "घमंड / अभिमान", correct: "C",
    opts: [
      { l: "A", w: "Humility", d: "A modest view of one's own importance (opposite)", h: "विनम्रता", type: "opposite" },
      { l: "B", w: "Modesty", d: "Unassuming behavior (opposite)", h: "शीलता", type: "opposite" },
      { l: "C", w: "Pride", d: "A feeling of deep pleasure or satisfaction derived from achievements", h: "अभिमान / घमंड", type: "correct" },
      { l: "D", w: "Kindness", d: "Quality of being friendly (unrelated)", h: "दयालुता", type: "unrelated" }
    ],
    example: "She was offended by his extreme arrogance and lack of manners.",
    hin_ex: "वह उसके अत्यधिक घमंड और शिष्टाचार की कमी से आहत थी।",
    related: ["Pride", "Haughtiness", "Conceit", "Hubris"]
  },
  {
    word: "Atone", eng: "Make amends or reparation", hin: "प्रायश्चित करना", correct: "B",
    opts: [
      { l: "A", w: "Sin", d: "Commit an immoral act (opposite)", h: "पाप करना", type: "opposite" },
      { l: "B", w: "Expiate", d: "Atone for guilt or sin", h: "प्रायश्चित करना", type: "correct" },
      { l: "C", w: "Blame", d: "Assign responsibility (unrelated)", h: "दोष लगाना", type: "unrelated" },
      { l: "D", w: "Ignore", d: "Disregard (unrelated)", h: "उपेक्षा करना", type: "unrelated" }
    ],
    example: "He wanted to atone for his past mistakes by working hard.",
    hin_ex: "वह कड़ी मेहनत करके अपनी पुरानी गलतियों का प्रायश्चित करना चाहता था।",
    related: ["Expiate", "Compensate", "Amend", "Redeem"]
  },
  {
    word: "Atypical", eng: "Not representative of a type, group, or class; abnormal", hin: "असामान्य / अपूर्व", correct: "D",
    opts: [
      { l: "A", w: "Typical", d: "Representative of a type (opposite)", h: "सामान्य", type: "opposite" },
      { l: "B", w: "Common", d: "Occurring frequently (opposite)", h: "आम", type: "opposite" },
      { l: "C", w: "Expected", d: "Regarded as likely to happen (opposite)", h: "अपेक्षित", type: "opposite" },
      { l: "D", w: "Unusual", d: "Not habitually or commonly occurring", h: "असामान्य / अनोखा", type: "correct" }
    ],
    example: "The cold spell was atypical for this warm season.",
    hin_ex: "इस गर्म मौसम में ठंड का दौर असामान्य था।",
    related: ["Unusual", "Abnormal", "Anomalous", "Irregular"]
  },
  {
    word: "Avaricious", eng: "Having or showing an extreme greed for wealth or material gain", hin: "लालची / लोभी", correct: "B",
    opts: [
      { l: "A", w: "Generous", d: "Willing to give freely (opposite)", h: "उदार", type: "opposite" },
      { l: "B", w: "Greedy", d: "Having an excessive desire for food or money", h: "लालची", type: "correct" },
      { l: "C", w: "Pious", d: "Devoutly religious (unrelated)", h: "धार्मिक", type: "unrelated" },
      { l: "D", w: "Humble", d: "Modest (unrelated)", h: "विनम्र", type: "unrelated" }
    ],
    example: "The avaricious landlord doubled the rent to exploit the tenants.",
    hin_ex: "लालची मकान मालिक ने किराएदारों का शोषण करने के लिए किराया दोगुना कर दिया।",
    related: ["Greedy", "Covetous", "Mercenary", "Miserly"]
  },
  {
    word: "Avenge", eng: "Inflict harm in return for an injury or wrong done to oneself or another", hin: "बदला लेना", correct: "C",
    opts: [
      { l: "A", w: "Forgive", d: "Stop feeling angry or resentful toward someone (opposite)", h: "माफ करना", type: "opposite" },
      { l: "B", w: "Pardon", d: "Forgive or excuse an offense (opposite)", h: "क्षमा करना", type: "opposite" },
      { l: "C", w: "Retaliate", d: "Make an attack in return for a similar attack", h: "बदला लेना / प्रतिकार करना", type: "correct" },
      { l: "D", w: "Support", d: "Give assistance (unrelated)", h: "समर्थन देना", type: "unrelated" }
    ],
    example: "He vowed to avenge the murder of his father.",
    hin_ex: "उसने अपने पिता की हत्या का बदला लेने की कसम खाई।",
    related: ["Retaliate", "Revenge", "Punish", "Requite"]
  },
  {
    word: "Aversion", eng: "A strong dislike or disinclination", hin: "घृणा / नापसंदगी", correct: "A",
    opts: [
      { l: "A", w: "Dislike", d: "A feeling of not liking someone or something", h: "नापसंदगी / घृणा", type: "correct" },
      { l: "B", w: "Affection", d: "A gentle feeling of fondness (opposite)", h: "स्नेह", type: "opposite" },
      { l: "C", w: "Liking", d: "A regard for something (opposite)", h: "पसंद", type: "opposite" },
      { l: "D", w: "Apathy", d: "Lack of concern (unrelated)", h: "उदासीनता", type: "unrelated" }
    ],
    example: "He has a strong aversion to public speaking.",
    hin_ex: "उसे सार्वजनिक रूप से बोलने से तीव्र नापसंदगी है।",
    related: ["Dislike", "Antipathy", "Hatred", "Loathing"]
  },
  {
    word: "Acquit", eng: "Free someone from a criminal charge by a verdict of not guilty", hin: "दोषमुक्त करना / बरी करना", correct: "D",
    opts: [
      { l: "A", w: "Convict", d: "Declare someone guilty (opposite)", h: "दोषी ठहराना", type: "opposite" },
      { l: "B", w: "Accuse", d: "Charge with an offense (opposite)", h: "आरोप लगाना", type: "opposite" },
      { l: "C", w: "Punish", d: "Inflict a penalty on (opposite)", h: "दंडित करना", type: "opposite" },
      { l: "D", w: "Clear", d: "Exonerate or declare innocent", h: "दोषमुक्त करना", type: "correct" }
    ],
    example: "The jury decided to acquit the defendant of all charges.",
    hin_ex: "जूरी ने प्रतिवादी को सभी आरोपों से बरी करने का फैसला किया।",
    related: ["Exonerate", "Absolve", "Vindicate", "Pardon"]
  },
  {
    word: "Affliction", eng: "A cause of pain or suffering", hin: "कष्ट / विपत्ति", correct: "C",
    opts: [
      { l: "A", w: "Pleasure", d: "A feeling of happy satisfaction (opposite)", h: "आनंद", type: "opposite" },
      { l: "B", w: "Health", d: "The state of being free from illness (opposite)", h: "स्वास्थ्य", type: "opposite" },
      { l: "C", w: "Suffering", d: "The state of undergoing pain, distress, or hardship", h: "पीड़ा / कष्ट", type: "correct" },
      { l: "D", w: "Comfort", d: "Physical ease (opposite)", h: "आराम", type: "opposite" }
    ],
    example: "The old man bore his affliction with great patience.",
    hin_ex: "वृद्ध व्यक्ति ने अपने कष्ट को बड़ी सहनशीलता के साथ झेला।",
    related: ["Suffering", "Distress", "Hardship", "Misery"]
  },
  {
    word: "Agitate", eng: "Make someone troubled or nervous; stir up", hin: "उकसाना / आंदोलित करना", correct: "A",
    opts: [
      { l: "A", w: "Disturb", d: "Interfere with the normal arrangement of", h: "अशांत करना / उद्वेलित करना", type: "correct" },
      { l: "B", w: "Calm", d: "Make quiet or tranquil (opposite)", h: "शांत करना", type: "opposite" },
      { l: "C", w: "Soothe", d: "Gently calm (opposite)", h: "शांत करना", type: "opposite" },
      { l: "D", w: "Please", d: "Make happy (unrelated)", h: "प्रसन्न करना", type: "unrelated" }
    ],
    example: "The rumors about layoffs began to agitate the staff.",
    hin_ex: "नौकरी से निकाले जाने की अफवाहों ने कर्मचारियों को अशांत करना शुरू कर दिया।",
    related: ["Disturb", "Fluster", "Perturb", "Arouse"]
  },
  {
    word: "Alacrity", eng: "Brisk and cheerful readiness", hin: "तत्परता / मुस्तैदी", correct: "B",
    opts: [
      { l: "A", w: "Reluctance", d: "Unwillingness to do something (opposite)", h: "अनिच्छा", type: "opposite" },
      { l: "B", w: "Eagerness", d: "Enthusiastic highly prepared state", h: "उत्सुकता / तत्परता", type: "correct" },
      { l: "C", w: "Apathy", d: "Lack of interest (opposite)", h: "उदासीनता", type: "opposite" },
      { l: "D", w: "Delay", d: "A period of time before something happens (opposite)", h: "देरी", type: "opposite" }
    ],
    example: "She accepted the invitation to speak with alacrity.",
    hin_ex: "उन्होंने भाषण देने का निमंत्रण तत्परता के साथ स्वीकार कर लिया।",
    related: ["Eagerness", "Readiness", "Enthusiasm", "Promptness"]
  },
  {
    word: "Alias", eng: "Used to indicate that a person is also known by another name", hin: "उपनाम / उर्फ", correct: "C",
    opts: [
      { l: "A", w: "Name", d: "The official moniker (unrelated)", h: "नाम", type: "unrelated" },
      { l: "B", w: "Truth", d: "The real state of things (unrelated)", h: "सत्य", type: "unrelated" },
      { l: "C", w: "Pseudonym", d: "A fictitious name, especially one used by an author", h: "उपनाम / झूठा नाम", type: "correct" },
      { l: "D", w: "ID", d: "Identity document (unrelated)", h: "पहचान", type: "unrelated" }
    ],
    example: "The spy traveled under an alias to hide his identity.",
    hin_ex: "जासूस ने अपनी पहचान छिपाने के लिए एक उपनाम (झूठे नाम) के तहत यात्रा की।",
    related: ["Pseudonym", "Assumed name", "Sobriquet"]
  },
  {
    word: "Apposite", eng: "Apt in the circumstances or in relation to something; appropriate", hin: "उचित / प्रासंगिक", correct: "A",
    opts: [
      { l: "A", w: "Appropriate", d: "Suitable or proper in the circumstances", h: "उचित / उपयुक्त", type: "correct" },
      { l: "B", w: "Inappropriate", d: "Unsuitable (opposite)", h: "अनुपयुक्त", type: "opposite" },
      { l: "C", w: "Opposite", d: "Directly contrary (unrelated)", h: "विपरीत", type: "unrelated" },
      { l: "D", w: "Irrelevant", d: "Not connected (opposite)", h: "अप्रासंगिक", type: "opposite" }
    ],
    example: "His remarks were apposite and helped clarify the situation.",
    hin_ex: "उनकी टिप्पणियां प्रासंगिक (उचित) थीं और उन्होंने स्थिति को स्पष्ट करने में मदद की।",
    related: ["Appropriate", "Suitable", "Apt", "Fitting"]
  },
  {
    word: "Appraise", eng: "Assess the value or quality of", hin: "मूल्यांकन करना", correct: "C",
    opts: [
      { l: "A", w: "Ignore", d: "Pay no attention to (opposite)", h: "अनदेखा करना", type: "opposite" },
      { l: "B", w: "Praise", d: "Express approval of (unrelated)", h: "प्रशंसा करना", type: "unrelated" },
      { l: "C", w: "Evaluate", d: "Form an idea of the amount, number, or value of", h: "मूल्यांकन करना / आंकना", type: "correct" },
      { l: "D", w: "Condemn", d: "Express complete disapproval (opposite)", h: "निंदा करना", type: "opposite" }
    ],
    example: "An expert was called to appraise the worth of the antique paintings.",
    hin_ex: "प्राचीन चित्रों के मूल्य का मूल्यांकन करने के लिए एक विशेषज्ञ को बुलाया गया था।",
    related: ["Evaluate", "Assess", "Estimate", "Value"]
  },
  {
    word: "Apprehend", eng: "Arrest someone for a crime; understand or perceive", hin: "पकड़ना / समझना", correct: "B",
    opts: [
      { l: "A", w: "Release", d: "Allow to go free (opposite)", h: "रिहा करना", type: "opposite" },
      { l: "B", w: "Arrest", d: "Seize someone by legal authority and take into custody", h: "गिरफ्तार करना / पकड़ना", type: "correct" },
      { l: "C", w: "Ignore", d: "Fail to notice (unrelated)", h: "उपेक्षा करना", type: "unrelated" },
      { l: "D", w: "Confuse", d: "Perplex (opposite)", h: "भ्रमित करना", type: "opposite" }
    ],
    example: "The police managed to apprehend the thief within an hour.",
    hin_ex: "पुलिस एक घंटे के भीतर चोर को पकड़ने में सफल रही।",
    related: ["Arrest", "Capture", "Understand", "Seize"]
  },
  {
    word: "Arbiter", eng: "A person who settles a dispute or has ultimate authority in a matter", hin: "पंच / मध्यस्थ", correct: "D",
    opts: [
      { l: "A", w: "Disputant", d: "A person in a dispute (opposite)", h: "विवादास्पद व्यक्ति", type: "opposite" },
      { l: "B", w: "Accused", d: "The person charged (unrelated)", h: "आरोपी", type: "unrelated" },
      { l: "C", w: "Witness", d: "A person who sees an event (unrelated)", h: "गवाह", type: "unrelated" },
      { l: "D", w: "Judge", d: "A public official appointed to decide cases in a court", h: "न्यायाधीश / पंच", type: "correct" }
    ],
    example: "The court acts as an arbiter between the state and the citizen.",
    hin_ex: "अदालत राज्य और नागरिक के बीच मध्यस्थ (पंच) के रूप में कार्य करती है।",
    related: ["Judge", "Arbitrator", "Mediator", "Referee"]
  },
  {
    word: "Artisan", eng: "A worker in a skilled trade, especially one that involves making things by hand", hin: "कारीगर / शिल्पी", correct: "A",
    opts: [
      { l: "A", w: "Craftsman", d: "A worker skilled in a particular craft", h: "शिल्पकार / कारीगर", type: "correct" },
      { l: "B", w: "Customer", d: "A person who buys goods (opposite)", h: "ग्राहक", type: "opposite" },
      { l: "C", w: "Amateur", d: "Inexpert (unrelated)", h: "नौसिखिया", type: "unrelated" },
      { l: "D", w: "Owner", d: "The legal possessor (unrelated)", h: "मालिक", type: "unrelated" }
    ],
    example: "The local market is famous for items made by hand by skilled artisans.",
    hin_ex: "स्थानीय बाजार कुशल कारीगरों द्वारा हाथ से बनाई गई वस्तुओं के लिए प्रसिद्ध है।",
    related: ["Craftsman", "Artificer", "Mechanic", "Maker"]
  },
  {
    word: "Asperity", eng: "Harshness of tone or manner", hin: "कर्कशता / तीखापन", correct: "B",
    opts: [
      { l: "A", w: "Mildness", d: "Gentleness or softness (opposite)", h: "सौम्यता", type: "opposite" },
      { l: "B", w: "Harshness", d: "The quality of being unpleasant, rough, or severe", h: "कठोरता / कर्कशता", type: "correct" },
      { l: "C", w: "Kindness", d: "Friendly nature (opposite)", h: "उदारता", type: "opposite" },
      { l: "D", w: "Politeness", d: "Respect (opposite)", h: "शिष्टता", type: "opposite" }
    ],
    example: "She pointed out his mistakes with some asperity in her voice.",
    hin_ex: "उसने अपनी आवाज़ में कुछ तीखेपन (कर्कशता) के साथ उसकी गलतियों की ओर इशारा किया।",
    related: ["Harshness", "Roughness", "Severity", "Sharpness"]
  },
  {
    word: "Audible", eng: "Able to be heard", hin: "सुनाई देने योग्य", correct: "C",
    opts: [
      { l: "A", w: "Silent", d: "Extremely quiet, not heard (opposite)", h: "मौन", type: "opposite" },
      { l: "B", w: "Invisible", d: "Cannot be seen (unrelated)", h: "अदृश्य", type: "unrelated" },
      { l: "C", w: "Hearable", d: "Capable of being heard", h: "श्रव्य / सुनने योग्य", type: "correct" },
      { l: "D", w: "Dim", d: "Lacking light or clarity (unrelated)", h: "धुंधला", type: "unrelated" }
    ],
    example: "The sound of the bell was barely audible in the traffic.",
    hin_ex: "यातायात में घंटी की आवाज मुश्किल से सुनाई देने योग्य थी।",
    related: ["Hearable", "Perceptible", "Clear", "Distinct"]
  },
  {
    word: "Axiom", eng: "A statement or proposition which is regarded as being established, accepted, or self-evidently true", hin: "स्वयंसिद्ध सत्य / सिद्धांत", correct: "B",
    opts: [
      { l: "A", w: "Lie", d: "An intentional untruth (opposite)", h: "झूठ", type: "opposite" },
      { l: "B", w: "Truth", d: "The quality or state of being true", h: "परम सत्य / सिद्धांत", type: "correct" },
      { l: "C", w: "Theory", d: "A system of ideas intended to explain something (unrelated)", h: "सिद्धांत / परिकल्पना", type: "unrelated" },
      { l: "D", w: "Error", d: "A mistake (opposite)", h: "त्रुटि", type: "opposite" }
    ],
    example: "It is an economic axiom that price rises when demand exceeds supply.",
    hin_ex: "यह एक स्वयंसिद्ध सत्य (सिद्धांत) है कि मांग बढ़ने पर कीमत बढ़ती है।",
    related: ["Truth", "Principle", "Postulate", "Maxim"]
  },
  {
    "word": "Abandon",
    "eng": "Cease to support or look after; desert",
    "hin": "परित्याग करना / छोड़ देना",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Forsake",
        "d": "Abandon or leave behind",
        "h": "त्यागना / छोड़ना",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Keep",
        "d": "Retain possession of (opposite)",
        "h": "रखना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Adopt",
        "d": "Choose to take up or follow (opposite)",
        "h": "गोद लेना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Cherish",
        "d": "Protect and care for lovingly (opposite)",
        "h": "संजोना",
        "type": "opposite"
      }
    ],
    "example": "The crew decided to abandon the sinking ship.",
    "hin_ex": "चालक दल ने डूबते जहाज को छोड़ने का निर्णय लिया।",
    "related": [
      "Forsake",
      "Desert",
      "Discard",
      "Relinquish"
    ]
  },
  {
    "word": "Abase",
    "eng": "Behave in a way that belittles or degrades someone",
    "hin": "अपमानित करना / नीचा दिखाना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Exalt",
        "d": "Hold in very high regard (opposite)",
        "h": "प्रशंसा करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Degrade",
        "d": "Lower in quality, character, or dignity",
        "h": "नीचा दिखाना / अपमानित करना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Honor",
        "d": "Regard with great respect (opposite)",
        "h": "सम्मानित करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Promote",
        "d": "Advance to a higher position (opposite)",
        "h": "बढ़ावा देना",
        "type": "opposite"
      }
    ],
    "example": "He would never abase himself by begging for mercy.",
    "hin_ex": "वह दया की भीख मांगकर कभी खुद को नीचा नहीं दिखाएगा।",
    "related": [
      "Degrade",
      "Humiliate",
      "Belittle",
      "Demean"
    ]
  },
  {
    "word": "Abash",
    "eng": "Make someone feel embarrassed, disconcerted, or ashamed",
    "hin": "लज्जित करना / घबराना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Soothe",
        "d": "Gently calm (unrelated)",
        "h": "शांत करना",
        "type": "unrelated"
      },
      {
        "l": "B",
        "w": "Embolden",
        "d": "Give someone courage (opposite)",
        "h": "साहस देना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Embarrass",
        "d": "Cause to feel self-conscious or ashamed",
        "h": "लज्जित करना / शर्मिंदा करना",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Encourage",
        "d": "Give support or confidence (opposite)",
        "h": "प्रोत्साहित करना",
        "type": "opposite"
      }
    ],
    "example": "She was abashed by his sudden praise in front of everyone.",
    "hin_ex": "सबके सामने उसकी अचानक तारीफ से वह लज्जित (शर्मिंदा) हो गई।",
    "related": [
      "Embarrass",
      "Confound",
      "Discomfit",
      "Shame"
    ]
  },
  {
    "word": "Abate",
    "eng": "Become less intense or widespread",
    "hin": "कम करना / धीमा होना / शांत होना",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Subside",
        "d": "Become less intense or severe",
        "h": "कम होना / शांत होना",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Increase",
        "d": "Become greater in size or amount (opposite)",
        "h": "बढ़ना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Intensify",
        "d": "Become stronger or more acute (opposite)",
        "h": "तीव्र होना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Prolong",
        "d": "Extend the duration of (unrelated)",
        "h": "लंबा खींचना",
        "type": "unrelated"
      }
    ],
    "example": "The storm began to abate towards the morning.",
    "hin_ex": "सुबह होते-होते तूफान शांत होने लगा।",
    "related": [
      "Subside",
      "Decrease",
      "Lessen",
      "Diminish"
    ]
  },
  {
    "word": "Abdicate",
    "eng": "Renounce one's throne or fail to fulfill a duty",
    "hin": "पद त्यागना / अधिकार त्यागना",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Claim",
        "d": "Assert that one has a right to (opposite)",
        "h": "दावा करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Defend",
        "d": "Resist an attack made on (unrelated)",
        "h": "रक्षा करना",
        "type": "unrelated"
      },
      {
        "l": "C",
        "w": "Accept",
        "d": "Consent to receive (opposite)",
        "h": "स्वीकार करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Renounce",
        "d": "Formally declare one's abandonment of a claim or right",
        "h": "त्यागना",
        "type": "correct"
      }
    ],
    "example": "The aging king chose to abdicate the throne in favor of his son.",
    "hin_ex": "बूढ़े राजा ने अपने पुत्र के पक्ष में सिंहासन त्यागने का निर्णय लिया।",
    "related": [
      "Renounce",
      "Resign",
      "Relinquish",
      "Surrender"
    ]
  },
  {
    "word": "Aberration",
    "eng": "A departure from what is normal, usual, or expected",
    "hin": "विचलन / सामान्य से भटकाव",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Conformity",
        "d": "Compliance with standards or rules (opposite)",
        "h": "अनुरूपता",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Deviation",
        "d": "The action of departing from an established course or standard",
        "h": "विचलन / भटकाव",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Regularity",
        "d": "The state or quality of being regular (opposite)",
        "h": "नियमितता",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Uniformity",
        "d": "The quality of remaining the same (opposite)",
        "h": "एकरूपता",
        "type": "opposite"
      }
    ],
    "example": "His sudden angry outburst was a temporary aberration.",
    "hin_ex": "उसका अचानक गुस्से में आना एक अस्थायी विचलन था।",
    "related": [
      "Deviation",
      "Anomaly",
      "Irregularity",
      "Divergence"
    ]
  },
  {
    "word": "Abet",
    "eng": "Encourage or assist someone to do something wrong, in particular to commit a crime",
    "hin": "उकसाना / दुष्प्रेरण करना",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Encourage",
        "d": "Give support, confidence, or hope to (in bad deed)",
        "h": "बढ़ावा देना / उकसाना",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Prevent",
        "d": "Keep from happening (opposite)",
        "h": "रोकना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Obstruct",
        "d": "Block or get in the way of (opposite)",
        "h": "बाधा डालना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Deter",
        "d": "Discourage someone from doing something (opposite)",
        "h": "रोकना",
        "type": "opposite"
      }
    ],
    "example": "She was accused of abetting the thief in the robbery.",
    "hin_ex": "उस पर चोरी में चोर को उकसाने और मदद करने का आरोप लगाया गया था।",
    "related": [
      "Incite",
      "Assist",
      "Collude",
      "Instigate"
    ]
  },
  {
    "word": "Abeyance",
    "eng": "A state of temporary disuse or suspension",
    "hin": "स्थगन / दुविधा",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Continuation",
        "d": "The action of carrying something on (opposite)",
        "h": "निरंतरता",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Revival",
        "d": "An improvement in the condition or strength of (opposite)",
        "h": "पुनरुद्धार",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Suspension",
        "d": "The temporary prevention of something from continuing",
        "h": "स्थगन / निलंबन",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Operation",
        "d": "The fact or condition of functioning (opposite)",
        "h": "संचालन",
        "type": "opposite"
      }
    ],
    "example": "The construction project was held in abeyance due to lack of funds.",
    "hin_ex": "धन की कमी के कारण निर्माण परियोजना को स्थगित कर दिया गया था।",
    "related": [
      "Suspension",
      "Dormancy",
      "Latency",
      "Inactivity"
    ]
  },
  {
    "word": "Abject",
    "eng": "Extremely bad, unpleasant, and degrading",
    "hin": "दयनीय / नीच",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Noble",
        "d": "Belonging to a high class (opposite)",
        "h": "कुलीन / महान",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Proud",
        "d": "Feeling deep pleasure or satisfaction (opposite)",
        "h": "गर्वित",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Exalted",
        "d": "Placed at a high level (opposite)",
        "h": "उच्च",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Miserable",
        "d": "Wretchedly unhappy or uncomfortable",
        "h": "दयनीय",
        "type": "correct"
      }
    ],
    "example": "Many families in the slums are living in abject poverty.",
    "hin_ex": "झुग्गी-झोपड़ियों में रहने वाले कई परिवार दयनीय गरीबी में जी रहे हैं।",
    "related": [
      "Miserable",
      "Wretched",
      "Hopeless",
      "Deplorable"
    ]
  },
  {
    "word": "Abjure",
    "eng": "Solemnly renounce a belief, cause, or claim",
    "hin": "शपथपूर्वक त्यागना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Assert",
        "d": "State a fact or belief confidently (opposite)",
        "h": "दावा करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Renounce",
        "d": "Formally declare one's abandonment of",
        "h": "त्यागना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Embrace",
        "d": "Accept or support willingly (opposite)",
        "h": "अपनाना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Uphold",
        "d": "Confirm or support (opposite)",
        "h": "समर्थन करना",
        "type": "opposite"
      }
    ],
    "example": "He chose to abjure his former political affiliations.",
    "hin_ex": "उन्होंने अपने पूर्व राजनीतिक जुड़ावों को शपथपूर्वक त्यागने का फैसला किया।",
    "related": [
      "Renounce",
      "Recant",
      "Retract",
      "Forswear"
    ]
  },
  {
    "word": "Ablution",
    "eng": "An act of washing oneself, especially as a religious rite",
    "hin": "धार्मिक स्नान / शुद्धि",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Washing",
        "d": "The act of cleaning with water",
        "h": "धोना / स्नान",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Defilement",
        "d": "The action of desecrating or spoiling (opposite)",
        "h": "दूषित करना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Contamination",
        "d": "The action of making impure (opposite)",
        "h": "मिलावट",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Soiling",
        "d": "Making dirty (opposite)",
        "h": "गंदा करना",
        "type": "opposite"
      }
    ],
    "example": "The priest performed his morning ablutions before the prayer.",
    "hin_ex": "पुजारी ने प्रार्थना से पहले सुबह का धार्मिक स्नान संपन्न किया।",
    "related": [
      "Washing",
      "Purification",
      "Cleansing",
      "Lavation"
    ]
  },
  {
    "word": "Abnegation",
    "eng": "The solemn rejection of a belief or self-denial",
    "hin": "आत्मत्याग / अस्वीकार",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Indulgence",
        "d": "Allowing oneself to enjoy something (opposite)",
        "h": "आसक्ति",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Acceptance",
        "d": "The action of consenting to receive (opposite)",
        "h": "स्वीकृति",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Denial",
        "d": "Rejection of a privilege or pleasure; self-denial",
        "h": "अस्वीकार / त्याग",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Greed",
        "d": "Intense and selfish desire (opposite)",
        "h": "लालच",
        "type": "opposite"
      }
    ],
    "example": "Her life was one of complete abnegation and service to others.",
    "hin_ex": "उनका जीवन पूर्ण आत्मत्याग और दूसरों की सेवा का था।",
    "related": [
      "Denial",
      "Renunciation",
      "Abstinence",
      "Surrender"
    ]
  },
  {
    "word": "Abode",
    "eng": "A place of residence; a house or home",
    "hin": "निवास स्थान / घर",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Office",
        "d": "A room or department where clerical work is done (unrelated)",
        "h": "कार्यालय",
        "type": "unrelated"
      },
      {
        "l": "B",
        "w": "Home",
        "d": "The place where one lives permanently",
        "h": "घर / निवास",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Outdoors",
        "d": "Any area outside buildings (opposite)",
        "h": "खुला मैदान",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Annex",
        "d": "An addition to a main building (unrelated)",
        "h": "परिशिष्ट",
        "type": "unrelated"
      }
    ],
    "example": "The humble traveler welcomed everyone into his simple abode.",
    "hin_ex": "विनम्र यात्री ने अपने साधारण निवास स्थान में सभी का स्वागत किया।",
    "related": [
      "Dwelling",
      "Residence",
      "Home",
      "Quarters"
    ]
  },
  {
    "word": "Abominable",
    "eng": "Causing moral revulsion; extremely unpleasant",
    "hin": "घिनौना / अरुचिकर",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Delightful",
        "d": "Causing great pleasure (opposite)",
        "h": "रमणीय",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Admirable",
        "d": "Arousing or deserving respect (opposite)",
        "h": "प्रशंसनीय",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Pleasant",
        "d": "Giving a sense of happy satisfaction (opposite)",
        "h": "सुखद",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Detestable",
        "d": "Deserving intense dislike",
        "h": "घिनौना / घृणास्पद",
        "type": "correct"
      }
    ],
    "example": "The prisoner was kept in abominable conditions.",
    "hin_ex": "कैदी को बेहद घिनौनी स्थितियों में रखा गया था।",
    "related": [
      "Detestable",
      "Loathsome",
      "Odious",
      "Hateful"
    ]
  },
  {
    "word": "Abortive",
    "eng": "Failing to produce the intended result",
    "hin": "विफल / अधूरा",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Unsuccessful",
        "d": "Not achieving target or goal",
        "h": "विफल",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Successful",
        "d": "Accomplishing an aim (opposite)",
        "h": "सफल",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Fruitful",
        "d": "Producing good results (opposite)",
        "h": "फलदायक",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Effective",
        "d": "Successful in producing a desired result (opposite)",
        "h": "असरदार",
        "type": "opposite"
      }
    ],
    "example": "They made an abortive attempt to bypass the security wall.",
    "hin_ex": "उन्होंने सुरक्षा दीवार को पार करने का एक विफल प्रयास किया।",
    "related": [
      "Unsuccessful",
      "Fruitless",
      "Futile",
      "Vain"
    ]
  },
  {
    "word": "Abrade",
    "eng": "Scrape or wear away by friction or erosion",
    "hin": "घिसना / रगड़ना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Polish",
        "d": "Make smooth and shiny by rubbing (opposite)",
        "h": "चमकाना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Erode",
        "d": "Gradually wear away",
        "h": "घिसना / नष्ट करना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Smooth",
        "d": "Having an even surface (opposite)",
        "h": "चिकना करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Protect",
        "d": "Keep safe from harm (opposite)",
        "h": "सुरक्षित करना",
        "type": "opposite"
      }
    ],
    "example": "The windblown sand began to abrade the ancient stone wall.",
    "hin_ex": "हवा से उड़ती रेत ने प्राचीन पत्थर की दीवार को घिसना शुरू कर दिया।",
    "related": [
      "Erode",
      "Scrape",
      "Wear away",
      "Chafe"
    ]
  },
  {
    "word": "Abridge",
    "eng": "Shorten a book, movie, speech, or other text without losing the sense",
    "hin": "संक्षिप्त करना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Expand",
        "d": "Make larger or more detailed (opposite)",
        "h": "बढ़ाना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Lengthen",
        "d": "Make longer (opposite)",
        "h": "लंबा करना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Shorten",
        "d": "Make or become shorter",
        "h": "संक्षिप्त करना",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Amplify",
        "d": "Increase the volume or size of (opposite)",
        "h": "विस्तार करना",
        "type": "opposite"
      }
    ],
    "example": "The author decided to abridge the novel for school children.",
    "hin_ex": "लेखक ने स्कूली बच्चों के लिए उपन्यास को संक्षिप्त करने का निर्णय लिया।",
    "related": [
      "Condense",
      "Shorten",
      "Abbreviate",
      "Truncate"
    ]
  },
  {
    "word": "Abrogate",
    "eng": "Repeal or do away with a law, right, or formal agreement",
    "hin": "रद्द करना / कानून समाप्त करना",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Enact",
        "d": "Make a bill or proposal into law (opposite)",
        "h": "कानून बनाना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Establish",
        "d": "Set up on a firm basis (opposite)",
        "h": "स्थापित करना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Validate",
        "d": "Check or prove the validity of (opposite)",
        "h": "मान्य करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Repeal",
        "d": "Revoke or annul a law or congressional act",
        "h": "रद्द करना / वापस लेना",
        "type": "correct"
      }
    ],
    "example": "The supreme court voted to abrogate the outdated regulation.",
    "hin_ex": "सुप्रीम कोर्ट ने पुराने नियम को रद्द करने के लिए मतदान किया।",
    "related": [
      "Repeal",
      "Annul",
      "Revoke",
      "Nullify"
    ]
  },
  {
    "word": "Abrupt",
    "eng": "Sudden and unexpected",
    "hin": "अचानक / एकाएक",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Sudden",
        "d": "Occurring or done quickly and unexpectedly",
        "h": "अचानक",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Gradual",
        "d": "Taking place by degrees (opposite)",
        "h": "क्रमशः",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Smooth",
        "d": "Without obstacles or sudden changes (opposite)",
        "h": "सहज / सुचारू",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Polite",
        "d": "Courteous (unrelated)",
        "h": "शिष्ट",
        "type": "unrelated"
      }
    ],
    "example": "The conference came to an abrupt end when the power failed.",
    "hin_ex": "बिजली गुल होने पर सम्मेलन अचानक समाप्त हो गया।",
    "related": [
      "Sudden",
      "Precipitous",
      "Unexpected",
      "Blunt"
    ]
  },
  {
    "word": "Abscond",
    "eng": "Leave hurriedly and secretly, typically to avoid detection of or arrest for an unlawful action",
    "hin": "फरार होना / भाग जाना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Remain",
        "d": "Stay in the same place (opposite)",
        "h": "बने रहना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Flee",
        "d": "Run away from a place or situation of danger",
        "h": "भाग जाना / फरार होना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Arrive",
        "d": "Reach a destination (unrelated)",
        "h": "पहुंचना",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Stay",
        "d": "Remain in a specified state (opposite)",
        "h": "ठहरना",
        "type": "opposite"
      }
    ],
    "example": "The treasurer absconded with all the club's membership fees.",
    "hin_ex": "कोषाध्यक्ष क्लब की सदस्यता शुल्क लेकर फरार हो गया।",
    "related": [
      "Flee",
      "Escape",
      "Decamp",
      "Bolt"
    ]
  },
  {
    "word": "Absolve",
    "eng": "Declare someone free from guilt, obligation, or punishment",
    "hin": "दोषमुक्त करना / पापमुक्त करना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Condemn",
        "d": "Express complete disapproval of (opposite)",
        "h": "निंदा करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Convict",
        "d": "Declare someone guilty of a crime (opposite)",
        "h": "दोषी ठहराना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Pardon",
        "d": "Forgive or excuse an offense",
        "h": "क्षमा करना / दोषमुक्त करना",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Blame",
        "d": "Assign responsibility for a fault (opposite)",
        "h": "दोष लगाना",
        "type": "opposite"
      }
    ],
    "example": "The court's decision will absolve her of any financial liability.",
    "hin_ex": "अदालत का फैसला उसे किसी भी वित्तीय दायित्व से मुक्त कर देगा।",
    "related": [
      "Acquit",
      "Pardon",
      "Exonerate",
      "Vindicate"
    ]
  },
  {
    "word": "Abstemious",
    "eng": "Not self-indulgent, especially when eating and drinking",
    "hin": "संयमी / परहेजगार",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Gluttonous",
        "d": "Excessively greedy (opposite)",
        "h": "पेटू / लालची",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Greedy",
        "d": "Having an excessive desire for food or wealth (opposite)",
        "h": "लोभी",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Indulgent",
        "d": "Overgenerous or lenient (opposite)",
        "h": "विलास-प्रिय",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Moderate",
        "d": "Average in intensity, amount, or degree; self-restraining",
        "h": "संयमित / मर्यादित",
        "type": "correct"
      }
    ],
    "example": "Monks are known for leading an abstemious lifestyle.",
    "hin_ex": "साधु-संत अपने संयमित जीवनशैली के लिए जाने जाते हैं।",
    "related": [
      "Moderate",
      "Temperate",
      "Sober",
      "Austere"
    ]
  },
  {
    "word": "Abstinence",
    "eng": "The practice of restraining oneself from indulging in something, typically alcohol or food",
    "hin": "परहेज / संयम",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Self-restraint",
        "d": "Restraint imposed by oneself on one's own actions",
        "h": "आत्म-संयम / परहेज",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Excess",
        "d": "An amount of something that is more than necessary (opposite)",
        "h": "अतिरेक",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Indulgence",
        "d": "The action of yielding to free wishes (opposite)",
        "h": "आसक्ति / तृप्ति",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Gluttony",
        "d": "Habitual greed or excess in eating (opposite)",
        "h": "अतिभोजन",
        "type": "opposite"
      }
    ],
    "example": "The doctor recommended complete abstinence from junk food.",
    "hin_ex": "डॉक्टर ने जंक फूड से पूरी तरह परहेज की सलाह दी।",
    "related": [
      "Self-restraint",
      "Temperance",
      "Teetotalism",
      "Sobriety"
    ]
  },
  {
    "word": "Abstruse",
    "eng": "Difficult to understand; obscure",
    "hin": "जटिल / समझने में अत्यंत कठिन",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Simple",
        "d": "Easy to understand (opposite)",
        "h": "सरल",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Obscure",
        "d": "Not discovered or known about; hard to perceive",
        "h": "अस्पष्ट / जटिल",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Clear",
        "d": "Easy to perceive or understand (opposite)",
        "h": "स्पष्ट",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Obvious",
        "d": "Easily perceived or understood (opposite)",
        "h": "जाहिर",
        "type": "opposite"
      }
    ],
    "example": "The physics professor spent hours explaining an abstruse quantum theory.",
    "hin_ex": "भौतिकी के प्रोफेसर ने एक जटिल क्वांटम सिद्धांत को समझाने में घंटों बिताए।",
    "related": [
      "Obscure",
      "Arcane",
      "Esoteric",
      "Recondite"
    ]
  },
  {
    "word": "Accolade",
    "eng": "An award or privilege granted as a special honor or as an acknowledgment of merit",
    "hin": "पुरस्कार / सम्मान",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Criticism",
        "d": "The expression of disapproval of someone based on faults (opposite)",
        "h": "आलोचना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Condemnation",
        "d": "The expression of very strong disapproval (opposite)",
        "h": "निंदा",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Honor",
        "d": "High respect; great esteem or award",
        "h": "सम्मान / पुरस्कार",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Rebuke",
        "d": "An expression of sharp disapproval (opposite)",
        "h": "फटकार",
        "type": "opposite"
      }
    ],
    "example": "She received the highest accolade for her lifelong service to education.",
    "hin_ex": "उन्हें शिक्षा के प्रति आजीवन सेवा के लिए सर्वोच्च पुरस्कार मिला।",
    "related": [
      "Honor",
      "Award",
      "Laurel",
      "Tribute"
    ]
  },
  {
    "word": "Accomplice",
    "eng": "A person who helps another commit a crime",
    "hin": "सह-अपराधी",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Adversary",
        "d": "One's opponent in a contest or conflict (opposite)",
        "h": "विरोधी",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Opponent",
        "d": "Someone who competes against another (opposite)",
        "h": "प्रतिद्वंद्वी",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Hero",
        "d": "A person admired for courage (unrelated)",
        "h": "नायक",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Partner",
        "d": "A person associated with another in an activity (especially illegal)",
        "h": "सहयोगी / भागीदार",
        "type": "correct"
      }
    ],
    "example": "The thief escaped, but his accomplice was arrested on the spot.",
    "hin_ex": "चोर भाग गया, लेकिन उसका सह-अपराधी मौके पर ही पकड़ा गया।",
    "related": [
      "Partner in crime",
      "Abettor",
      "Collaborator",
      "Accessory"
    ]
  },
  {
    "word": "Accord",
    "eng": "An official agreement or treaty; give or grant someone power or status",
    "hin": "सहमति / समझौता",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Agreement",
        "d": "Harmony or conformity in opinion",
        "h": "सहमति / समझौता",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Discord",
        "d": "Disagreement between people (opposite)",
        "h": "कलह / असहमति",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Strife",
        "d": "Angry or bitter disagreement (opposite)",
        "h": "संघर्ष",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Contention",
        "d": "Heated disagreement (opposite)",
        "h": "विवाद",
        "type": "opposite"
      }
    ],
    "example": "The nations finally reached a historic environmental accord.",
    "hin_ex": "अंततः देश एक ऐतिहासिक पर्यावरण समझौते पर पहुंचे।",
    "related": [
      "Agreement",
      "Treaty",
      "Pact",
      "Harmony"
    ]
  },
  {
    "word": "Accrue",
    "eng": "Be received by someone in regular or increasing amounts over time",
    "hin": "इकट्ठा होना / बढ़ना / संचित होना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Lose",
        "d": "Be deprived of or cease to have (opposite)",
        "h": "खोना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Accumulate",
        "d": "Gather together or acquire an increasing number of",
        "h": "संचित होना / बढ़ना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Disperse",
        "d": "Go in different directions (opposite)",
        "h": "बिखरना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Dwindle",
        "d": "Diminish gradually in size or strength (opposite)",
        "h": "घटना / कम होना",
        "type": "opposite"
      }
    ],
    "example": "Financial benefits will accrue to your account over the years.",
    "hin_ex": "वर्षों के दौरान आपके खाते में वित्तीय लाभ संचित (जमा) होंगे।",
    "related": [
      "Accumulate",
      "Amass",
      "Collect",
      "Grow"
    ]
  },
  {
    "word": "Accumulate",
    "eng": "Gather together or acquire an increasing number or quantity of",
    "hin": "संग्रह करना / इकट्ठा करना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Scatter",
        "d": "Throw in various random directions (opposite)",
        "h": "बिखेरना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Distribute",
        "d": "Give shares of (opposite)",
        "h": "वितरण करना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Amass",
        "d": "Gather together or accumulate a large amount of",
        "h": "एकत्र करना / संग्रह",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Spend",
        "d": "Pay out money (unrelated)",
        "h": "खर्च करना",
        "type": "unrelated"
      }
    ],
    "example": "Dust began to accumulate on the old books in the library.",
    "hin_ex": "पुस्तकालय में पुरानी किताबों पर धूल जमा होने लगी।",
    "related": [
      "Amass",
      "Gather",
      "Collect",
      "Pile up"
    ]
  },
  {
    "word": "Acquaint",
    "eng": "Make someone aware of or familiar with",
    "hin": "परिचित कराना / अवगत कराना",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Ignore",
        "d": "Refuse to take notice of (opposite)",
        "h": "अनदेखा करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Conceal",
        "d": "Keep from sight (unrelated)",
        "h": "छिपाना",
        "type": "unrelated"
      },
      {
        "l": "C",
        "w": "Mislead",
        "d": "Cause someone to have a wrong idea (opposite)",
        "h": "गुमराह करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Familiarize",
        "d": "Give someone knowledge or understanding of something",
        "h": "परिचित कराना / अवगत कराना",
        "type": "correct"
      }
    ],
    "example": "You must acquaint yourself with the guidelines before filling the form.",
    "hin_ex": "फॉर्म भरने से पहले आपको दिशानिर्देशों से परिचित हो जाना चाहिए।",
    "related": [
      "Familiarize",
      "Inform",
      "Apprise",
      "Enlighten"
    ]
  },
  {
    "word": "Acquittal",
    "eng": "A judgment that a person is not guilty of the crime with which they have been charged",
    "hin": "दोषमुक्ति / रिहाई",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Exoneration",
        "d": "The action of officially absolving someone from blame",
        "h": "दोषमुक्ति",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Conviction",
        "d": "A formal declaration that someone is guilty (opposite)",
        "h": "दोषसिद्धि",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Imprisonment",
        "d": "The state of being imprisoned (opposite)",
        "h": "कैद",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Punishment",
        "d": "The infliction of a penalty (opposite)",
        "h": "सजा",
        "type": "opposite"
      }
    ],
    "example": "The trial ended in a clean acquittal for the defendant.",
    "hin_ex": "मुकदमा प्रतिवादी के लिए एक साफ दोषमुक्ति (रिहाई) के साथ समाप्त हुआ।",
    "related": [
      "Exoneration",
      "Absolution",
      "Clearance",
      "Vindication"
    ]
  },
  {
    "word": "Actionable",
    "eng": "Giving sufficient reason to take legal action",
    "hin": "कार्रवाई योग्य / कानूनी कार्रवाई के लायक",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Exempt",
        "d": "Free from an obligation (unrelated)",
        "h": "मुक्त",
        "type": "unrelated"
      },
      {
        "l": "B",
        "w": "Justiciable",
        "d": "Subject to trial in a court of law",
        "h": "न्यायालयीन / कार्रवाई योग्य",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Illegal",
        "d": "Contrary to law (unrelated)",
        "h": "गैरकानूनी",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Innocent",
        "d": "Not guilty of a crime (unrelated)",
        "h": "निर्दोष",
        "type": "unrelated"
      }
    ],
    "example": "Slander is an actionable offense in many countries.",
    "hin_ex": "कई देशों में मानहानि एक कानूनी कार्रवाई योग्य अपराध है।",
    "related": [
      "Justiciable",
      "Lawful",
      "Prosecutable"
    ]
  },
  {
    "word": "Actuate",
    "eng": "Cause a machine or device to operate; motivate someone to act",
    "hin": "सक्रिय करना / प्रेरित करना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Deter",
        "d": "Discourage someone from doing something (opposite)",
        "h": "रोकना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Halt",
        "d": "Bring to an abrupt stop (opposite)",
        "h": "रोकना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Impel",
        "d": "Drive, force, or urge someone to do something",
        "h": "प्रेरित करना / धकेलना",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Retard",
        "d": "Delay or hold back in terms of progress (opposite)",
        "h": "मंद करना",
        "type": "opposite"
      }
    ],
    "example": "The electronic switch is actuated by a motion sensor.",
    "hin_ex": "इलेक्ट्रॉनिक स्विच मोशन सेंसर द्वारा सक्रिय होता है।",
    "related": [
      "Activate",
      "Impel",
      "Drive",
      "Trigger"
    ]
  },
  {
    "word": "Adage",
    "eng": "A proverb or short statement expressing a general truth",
    "hin": "कहावत / लोकोक्ति",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Lie",
        "d": "An intentional untruth (opposite)",
        "h": "झूठ",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Rumor",
        "d": "A currently circulating story of unverified truth (unrelated)",
        "h": "अफवाह",
        "type": "unrelated"
      },
      {
        "l": "C",
        "w": "Fable",
        "d": "A short story with animals (close but distinct)",
        "h": "काल्पनिक कहानी",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Proverb",
        "d": "A short well-known saying stating a general truth",
        "h": "कहावत / लोकोक्ति",
        "type": "correct"
      }
    ],
    "example": "The old adage 'practice makes perfect' is highly applicable here.",
    "hin_ex": "पुरानी कहावत 'अभ्यास मनुष्य को पूर्ण बनाता है' यहाँ अत्यधिक लागू होती है।",
    "related": [
      "Proverb",
      "Maxim",
      "Saw",
      "Aphorism"
    ]
  },
  {
    "word": "Adherent",
    "eng": "Someone who supports a particular party, person, or set of ideas",
    "hin": "अनुयायी / समर्थक",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Supporter",
        "d": "A person who approves of and encourages someone",
        "h": "समर्थक / अनुयायी",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Opponent",
        "d": "Someone who competes against (opposite)",
        "h": "विरोधी",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Detractor",
        "d": "A person who disparages someone (opposite)",
        "h": "आलोचक",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Rival",
        "d": "A person competing with another (opposite)",
        "h": "प्रतिद्वंद्वी",
        "type": "opposite"
      }
    ],
    "example": "He remained a loyal adherent of the leader even in tough times.",
    "hin_ex": "कठिन समय में भी वह नेता का वफादार समर्थक बना रहा।",
    "related": [
      "Supporter",
      "Follower",
      "Disciple",
      "Advocate"
    ]
  },
  {
    "word": "Adieu",
    "eng": "A farewell remark; goodbye",
    "hin": "अलविदा",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Hello",
        "d": "A greeting used to begin a conversation (opposite)",
        "h": "नमस्ते",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Farewell",
        "d": "An act of parting or marking someone's departure",
        "h": "अलविदा",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Welcome",
        "d": "An instance of welcoming someone (opposite)",
        "h": "स्वागत",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Meeting",
        "d": "An assembly of people (unrelated)",
        "h": "बैठक",
        "type": "unrelated"
      }
    ],
    "example": "We bid a fond adieu to our colleagues as they left for holidays.",
    "hin_ex": "जब हमारे सहयोगी छुट्टियों के लिए रवाना हुए तो हमने उन्हें प्यार भरा अलविदा कहा।",
    "related": [
      "Farewell",
      "Goodbye",
      "Valediction"
    ]
  },
  {
    "word": "Adjourn",
    "eng": "Break off a meeting, legal case, or game with the intention of resuming it later",
    "hin": "स्थगित करना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Convene",
        "d": "Come or bring together for a meeting (opposite)",
        "h": "आयोजित करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Continue",
        "d": "Persist in an activity (opposite)",
        "h": "जारी रखना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Postpone",
        "d": "Cause or arrange for something to take place at a time later",
        "h": "स्थगित करना",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Accelerate",
        "d": "Begin to move more quickly (unrelated)",
        "h": "तेज करना",
        "type": "unrelated"
      }
    ],
    "example": "The court decided to adjourn the hearing until next Monday.",
    "hin_ex": "अदालत ने सुनवाई अगले सोमवार तक स्थगित करने का फैसला किया।",
    "related": [
      "Postpone",
      "Defer",
      "Suspend",
      "Delay"
    ]
  },
  {
    "word": "Adjunct",
    "eng": "A thing added to something else as a supplementary rather than an essential part",
    "hin": "सहायक / अतिरिक्त हिस्सा",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Core",
        "d": "The central or most important part (opposite)",
        "h": "मूल भाग",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Necessity",
        "d": "The state of being indispensable (opposite)",
        "h": "आवश्यकता",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Detriment",
        "d": "The state of being harmed (unrelated)",
        "h": "नुकसान",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Supplement",
        "d": "A thing added to something else in order to complete it",
        "h": "पूरक / अतिरिक्त हिस्सा",
        "type": "correct"
      }
    ],
    "example": "Physical exercises are a useful adjunct to a healthy diet.",
    "hin_ex": "शारीरिक व्यायाम स्वस्थ आहार के लिए एक उपयोगी पूरक (अतिरिक्त हिस्सा) हैं।",
    "related": [
      "Supplement",
      "Addition",
      "Accessory",
      "Appendix"
    ]
  },
  {
    "word": "Adjure",
    "eng": "Urge or request someone solemnly or earnestly to do something",
    "hin": "अनुरोध करना / शपथ दिलाना",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Beseech",
        "d": "Ask someone urgently and fervently to do something",
        "h": "विनती करना / अनुरोध",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Command",
        "d": "Give an authoritative order (opposite)",
        "h": "आदेश देना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Order",
        "d": "An authoritative direction (opposite)",
        "h": "आज्ञा देना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Ignore",
        "d": "Pay no attention to (unrelated)",
        "h": "उपेक्षा करना",
        "type": "unrelated"
      }
    ],
    "example": "I adjure you to speak only the absolute truth before the jury.",
    "hin_ex": "मैं आपसे जूरी के सामने केवल पूर्ण सत्य बोलने का अनुरोध करता हूँ।",
    "related": [
      "Beseech",
      "Entreat",
      "Implore",
      "Urge"
    ]
  },
  {
    "word": "Adulation",
    "eng": "Obsequious flattery; excessive admiration or praise",
    "hin": "अत्यधिक प्रशंसा / चापलूसी",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Abuse",
        "d": "Use of insulting language (opposite)",
        "h": "गाली / दुर्व्यवहार",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Flattery",
        "d": "Excessive and insincere praise, given to win favor",
        "h": "चापलूसी / अति-प्रशंसा",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Criticism",
        "d": "Disapproval based on perceived faults (opposite)",
        "h": "आलोचना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Condemnation",
        "d": "Strong disapproval (opposite)",
        "h": "निंदा",
        "type": "opposite"
      }
    ],
    "example": "The famous actor found it hard to cope with the constant adulation.",
    "hin_ex": "प्रसिद्ध अभिनेता के लिए लगातार होने वाली चापलूसी (अति-प्रशंसा) का सामना करना कठिन था।",
    "related": [
      "Flattery",
      "Worship",
      "Adoration",
      "Sycophancy"
    ]
  },
  {
    "word": "Adumbrate",
    "eng": "Report or represent in outline; foreshadow future events",
    "hin": "पूर्वाभास देना / रूपरेखा बनाना",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Detail",
        "d": "Describe item by item (opposite)",
        "h": "विस्तार से बताना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Explain",
        "d": "Make clear by describing (opposite)",
        "h": "समझाना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Outline",
        "d": "Give a summary of the main points of something",
        "h": "रूपरेखा बनाना / इशारा",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Clarify",
        "d": "Make less confused (opposite)",
        "h": "स्पष्ट करना",
        "type": "opposite"
      }
    ],
    "example": "The initial report adumbrates the main issues we need to solve.",
    "hin_ex": "प्रारंभिक रिपोर्ट उन मुख्य मुद्दों की रूपरेखा तैयार करती है जिन्हें हमें हल करने की आवश्यकता है।",
    "related": [
      "Outline",
      "Foreshadow",
      "Sketch",
      "Suggest"
    ]
  },
  {
    "word": "Advent",
    "eng": "The arrival of a notable person, thing, or event",
    "hin": "आगमन",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Departure",
        "d": "The action of leaving (opposite)",
        "h": "प्रस्थान",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Exit",
        "d": "An act of going out (opposite)",
        "h": "निकास",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "End",
        "d": "A final part of something (opposite)",
        "h": "अंत",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Arrival",
        "d": "The emergence or appearance of a new event or invention",
        "h": "आगमन",
        "type": "correct"
      }
    ],
    "example": "The advent of personal computers revolutionized the workplace.",
    "hin_ex": "पर्सनल कंप्यूटर के आगमन ने कार्यस्थल में क्रांति ला दी।",
    "related": [
      "Arrival",
      "Appearance",
      "Emergence",
      "Inception"
    ]
  },
  {
    "word": "Adventitious",
    "eng": "Happening or carried on according to chance rather than design or inherent nature",
    "hin": "आकस्मिक / बाहरी",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Accidental",
        "d": "Happening by chance or unexpectedly",
        "h": "आकस्मिक / संयोगवश",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Inherent",
        "d": "Existing in something as a permanent attribute (opposite)",
        "h": "निहित / जन्मजात",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Essential",
        "d": "Absolutely necessary (opposite)",
        "h": "आवश्यक",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Planned",
        "d": "Decided on beforehand (opposite)",
        "h": "नियोजित",
        "type": "opposite"
      }
    ],
    "example": "He argued that the moral rules were not adventitious but intrinsic.",
    "hin_ex": "उन्होंने तर्क दिया कि नैतिक नियम आकस्मिक नहीं बल्कि स्वाभाविक थे।",
    "related": [
      "Accidental",
      "Fortuitous",
      "Extraneous",
      "Casual"
    ]
  },
  {
    "word": "Aesthetic",
    "eng": "Concerned with beauty or the appreciation of beauty",
    "hin": "कलात्मक / सौंदर्यशास्त्रीय",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Ugly",
        "d": "Unpleasant or repulsive in appearance (opposite)",
        "h": "कुरूप",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Artistic",
        "d": "Having or revealing creative skill; beautiful",
        "h": "कलात्मक / सौंदर्यपूर्ण",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Practical",
        "d": "Concerned with the actual doing of something (unrelated)",
        "h": "व्यावहारिक",
        "type": "unrelated"
      },
      {
        "l": "D",
        "w": "Plain",
        "d": "Simple, unadorned (opposite)",
        "h": "सादा",
        "type": "opposite"
      }
    ],
    "example": "The building was designed with great attention to aesthetic details.",
    "hin_ex": "इमारत को सौंदर्य संबंधी (कलात्मक) विवरणों पर बहुत ध्यान देकर डिजाइन किया गया था।",
    "related": [
      "Artistic",
      "Beautiful",
      "Tasteful"
    ]
  },
  {
    "word": "Affiliation",
    "eng": "The state or relation of being closely associated or affiliated with a particular group",
    "hin": "संबद्धता / जुड़ाव",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Separation",
        "d": "The action of moving or keeping apart (opposite)",
        "h": "अलगाव",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Detachment",
        "d": "The state of being objective or aloof (opposite)",
        "h": "पृथक होना",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Association",
        "d": "A connection or cooperative link between people or groups",
        "h": "संबद्धता / जुड़ाव",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Enmity",
        "d": "The state of being actively opposed (opposite)",
        "h": "शत्रुता",
        "type": "opposite"
      }
    ],
    "example": "He refused to disclose his political affiliation.",
    "hin_ex": "उन्होंने अपनी राजनीतिक संबद्धता (जुड़ाव) का खुलासा करने से इनकार कर दिया।",
    "related": [
      "Association",
      "Alliance",
      "Connection",
      "Coalition"
    ]
  },
  {
    "word": "Affinity",
    "eng": "A spontaneous or natural liking or sympathy for someone or something",
    "hin": "आकर्षण / सहानुभूति / आत्मीयता",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Antipathy",
        "d": "A deep-seated feeling of dislike (opposite)",
        "h": "घृणा / चिढ़",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Aversion",
        "d": "A strong dislike or disinclination (opposite)",
        "h": "नापसंदगी",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Hatred",
        "d": "Intense dislike (opposite)",
        "h": "नफरत",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Attraction",
        "d": "The action or power of drawing together or pleasing",
        "h": "आकर्षण / लगाव",
        "type": "correct"
      }
    ],
    "example": "She has always felt a deep affinity for classical Indian music.",
    "hin_ex": "उन्होंने हमेशा शास्त्रीय भारतीय संगीत के प्रति गहरा लगाव (आत्मीयता) महसूस किया है।",
    "related": [
      "Attraction",
      "Sympathy",
      "Rapport",
      "Harmony"
    ]
  },
  {
    "word": "Affirmation",
    "eng": "The action of affirming something or being affirmed; a formal declaration",
    "hin": "पुष्टि / दृढ़ कथन",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Declaration",
        "d": "A formal or explicit statement or announcement",
        "h": "घोषणा / पुष्टि",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Denial",
        "d": "The action of declaring something to be untrue (opposite)",
        "h": "अस्वीकार / खंडन",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Refutation",
        "d": "The action of proving a statement to be wrong (opposite)",
        "h": "खंडन",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Doubt",
        "d": "A feeling of uncertainty (opposite)",
        "h": "संदेह",
        "type": "opposite"
      }
    ],
    "example": "He nodded his head in silent affirmation of the terms.",
    "hin_ex": "उन्होंने शर्तों की मौन पुष्टि में अपना सिर हिलाया।",
    "related": [
      "Declaration",
      "Assertion",
      "Confirmation",
      "Ratification"
    ]
  },
  {
    "word": "Aggravate",
    "eng": "Make a problem, injury, or offense worse or more serious",
    "hin": "बदतर करना / भड़काना",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Alleviate",
        "d": "Make suffering less severe (opposite)",
        "h": "कम करना",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Worsen",
        "d": "Make or become worse",
        "h": "बदतर करना / बिगाड़ना",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Soothe",
        "d": "Gently calm (opposite)",
        "h": "शांत करना",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Pacify",
        "d": "Quell the anger or agitation of (opposite)",
        "h": "शांत करना",
        "type": "opposite"
      }
    ],
    "example": "Running will only aggravate your knee injury.",
    "hin_ex": "दौड़ने से आपके घुटने की चोट और अधिक बिगड़ (बदतर) जाएगी।",
    "related": [
      "Worsen",
      "Exasperate",
      "Provoke",
      "Irritate"
    ]
  },
  {
    "word": "Aggregate",
    "eng": "A whole formed by combining several separate elements",
    "hin": "कुल योग / संचित",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Individual",
        "d": "Single or separate (opposite)",
        "h": "व्यक्तिगत",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Part",
        "d": "Some but not all of something (opposite)",
        "h": "हिस्सा",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Total",
        "d": "The whole number or amount",
        "h": "कुल / कुल योग",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Fraction",
        "d": "A small part (opposite)",
        "h": "अंश",
        "type": "opposite"
      }
    ],
    "example": "The aggregate score of the two matches was three to two.",
    "hin_ex": "दोनों मैचों का कुल योग (स्कोर) तीन-दो था।",
    "related": [
      "Total",
      "Sum",
      "Combined",
      "Collective"
    ]
  },
  {
    "word": "Aggressive",
    "eng": "Ready or likely to attack or confront; behaving in a hostile way",
    "hin": "आक्रामक / लड़ाकू",
    "correct": "D",
    "opts": [
      {
        "l": "A",
        "w": "Gentle",
        "d": "Mild or kind (opposite)",
        "h": "सौम्य / विनम्र",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Peaceful",
        "d": "Free from disturbance; tranquil (opposite)",
        "h": "शांतिप्रिय",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Passive",
        "d": "Accepting what happens without active response (opposite)",
        "h": "निष्क्रिय",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Hostile",
        "d": "Unfriendly; antagonistic; ready to fight",
        "h": "शत्रुतापूर्ण / आक्रामक",
        "type": "correct"
      }
    ],
    "example": "The stray dog showed aggressive behavior when approached.",
    "hin_ex": "पास जाने पर लावारिस कुत्ते ने आक्रामक व्यवहार दिखाया।",
    "related": [
      "Hostile",
      "Belligerent",
      "Combative",
      "Pugnacious"
    ]
  },
  {
    "word": "Agile",
    "eng": "Able to move quickly and easily; nimble",
    "hin": "फुर्तीला / चुस्त",
    "correct": "A",
    "opts": [
      {
        "l": "A",
        "w": "Nimble",
        "d": "Quick and light in movement",
        "h": "फुर्तीला / चुस्त",
        "type": "correct"
      },
      {
        "l": "B",
        "w": "Clumsy",
        "d": "Awkward in movement (opposite)",
        "h": "बेढंगा",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Sluggish",
        "d": "Slow-moving or inactive (opposite)",
        "h": "सुस्त",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Heavy",
        "d": "Of great weight (unrelated)",
        "h": "भारी",
        "type": "unrelated"
      }
    ],
    "example": "The gymnast made an agile leap and landed perfectly.",
    "hin_ex": "जिम्नास्ट ने फुर्तीली छलांग लगाई और पूरी तरह से लैंड किया।",
    "related": [
      "Nimble",
      "Lithe",
      "Supple",
      "Quick"
    ]
  },
  {
    "word": "Agony",
    "eng": "Extreme physical or mental suffering",
    "hin": "अत्यधिक मानसिक या शारीरिक कष्ट / पीड़ा",
    "correct": "B",
    "opts": [
      {
        "l": "A",
        "w": "Pleasure",
        "d": "A feeling of happy satisfaction (opposite)",
        "h": "आनंद",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Suffering",
        "d": "The state of undergoing pain, distress, or hardship",
        "h": "पीड़ा / कष्ट / संताप",
        "type": "correct"
      },
      {
        "l": "C",
        "w": "Ecstasy",
        "d": "An overwhelming feeling of great happiness (opposite)",
        "h": "परमानंद",
        "type": "opposite"
      },
      {
        "l": "D",
        "w": "Relief",
        "d": "A feeling of reassurance (opposite)",
        "h": "राहत",
        "type": "opposite"
      }
    ],
    "example": "He was in absolute agony after fracturing his leg.",
    "hin_ex": "पैर टूटने के बाद वह अत्यंत पीड़ा (कष्ट) में था।",
    "related": [
      "Suffering",
      "Pain",
      "Anguish",
      "Torment"
    ]
  },
  {
    "word": "Alien",
    "eng": "Belonging to a foreign country or nation; unfamiliar or unacceptable",
    "hin": "विदेशी / अजनबी / अलग",
    "correct": "C",
    "opts": [
      {
        "l": "A",
        "w": "Native",
        "d": "Associated with the place of birth (opposite)",
        "h": "देशी",
        "type": "opposite"
      },
      {
        "l": "B",
        "w": "Local",
        "d": "Relating to a particular area (opposite)",
        "h": "स्थानीय",
        "type": "opposite"
      },
      {
        "l": "C",
        "w": "Foreign",
        "d": "Of or from another country or nation",
        "h": "विदेशी / बाहरी",
        "type": "correct"
      },
      {
        "l": "D",
        "w": "Familiar",
        "d": "Well known from long association (opposite)",
        "h": "परिचित",
        "type": "opposite"
      }
    ],
    "example": "The custom felt completely alien to the visitors.",
    "hin_ex": "आगंतुकों को वह प्रथा बिल्कुल विदेशी (अजीब) लगी।",
    "related": [
      "Foreign",
      "Exotic",
      "Unfamiliar",
      "Strange"
    ]
  }
];
