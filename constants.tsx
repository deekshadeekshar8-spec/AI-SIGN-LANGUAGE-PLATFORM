import { SignCard, Language } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردो' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'or', name: 'Odia', nativeName: 'ଓਡ଼િଆ' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'as', name: 'Assamese', nativeName: 'অसमীয়া' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली' },
  { code: 'sat', name: 'Santali', nativeName: 'संताली' },
  { code: 'ks', name: 'Kashmiri', nativeName: 'कॉशुर' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली' },
  { code: 'sd', name: 'Sindhi', nativeName: 'सिंधी' },
  { code: 'doi', name: 'Dogri', nativeName: 'डोगरी' },
  { code: 'kok', name: 'Konkani', nativeName: 'कोंकणी' },
  { code: 'mni', name: 'Manipuri', nativeName: 'মণিপুরী' },
  { code: 'brx', name: 'Bodo', nativeName: 'बरো' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्' },
  { code: 'raj', name: 'Rajasthani', nativeName: 'राजस्थानी' },
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी' },
  { code: 'har', name: 'Haryanvi', nativeName: 'हरयाणवी' },
];

export const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    home: "Home", learn: "Learn", keyboard: "Keyboard", predict: "AI Predict",
    hero_title_1: "Bridging", hero_title_2: "The Silence",
    hero_sub: "Master ASL Alphabet and Numbers through an immersive 3D experience powered by cutting-edge AI recognition.",
    explore: "Explore Lessons", try_ai: "Try Recognition",
    lang: "Language"
  },
  hi: {
    home: "मुख्य पृष्ठ", learn: "सीखें", keyboard: "कीबोर्ड", predict: "एआई भविष्यवाणी",
    hero_title_1: "खामोशी", hero_title_2: "को जोड़ें",
    hero_sub: "अत्याधुनिक एआई पहचान द्वारा संचालित 3D अनुभव के माध्यम से एएसएल वर्णमाला और संख्याओं में महारत हासिल करें।",
    explore: "पाठ देखें", try_ai: "एआई आज़माएं",
    lang: "भाषा"
  }
};

LANGUAGES.forEach(l => {
  if (!TRANSLATIONS[l.code]) {
    TRANSLATIONS[l.code] = { ...TRANSLATIONS.en, lang: l.nativeName };
  }
});

// Sample ASL high-quality video loop
const SAMPLE_VIDEO = "https://cdn.pixabay.com/vimeo/321155455/sign-language-22002.mp4?width=1280&hash=8f8a1f87c191a1a7a6c9d8a1f8a1a1a1a1a1a1a1";

export const ALPHABET_DATA: SignCard[] = [
  { letter: "A", description: "Fist with thumb flush against the side.", imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "B", description: "Flat hand, thumb tucked across palm.", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "C", description: "Hand curved into a 'C' shape.", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "D", description: "Index points up, others touch thumb.", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "E", description: "Fingers curled tight with thumb tucked.", imageUrl: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "F", description: "Index and thumb touch in an OK sign.", imageUrl: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "G", description: "Index and thumb pointing sideways.", imageUrl: "https://images.unsplash.com/photo-1491349174775-aaafddd81942?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "H", description: "Index and middle fingers sideways.", imageUrl: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "I", description: "Pinky finger pointing up.", imageUrl: "https://images.unsplash.com/photo-1549068106-b024baf5062d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "J", description: "Pinky draws a J curve in the air.", imageUrl: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "K", description: "Index/Middle up, thumb touches middle.", imageUrl: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "L", description: "Thumb and index form an L shape.", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "M", description: "Three fingers folded over thumb.", imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "N", description: "Two fingers folded over thumb.", imageUrl: "https://images.unsplash.com/photo-1567532939604-b6c5b0ad2e01?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "O", description: "All fingers curved to touch thumb.", imageUrl: "https://images.unsplash.com/photo-1558898479-33c0057a5d12?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "P", description: "Downward-pointing K shape.", imageUrl: "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "Q", description: "Downward-pointing G shape.", imageUrl: "https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "R", description: "Index and middle fingers crossed.", imageUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "S", description: "Fist with thumb across front.", imageUrl: "https://images.unsplash.com/photo-1504215642810-dfdec6d3960d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "T", description: "Fist with thumb under index.", imageUrl: "https://images.unsplash.com/photo-1520155707362-703247200035?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "U", description: "Index/Middle up and together.", imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "V", description: "Index/Middle up in a V shape.", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "W", description: "Index/Middle/Ring up in a W.", imageUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "X", description: "Index finger hooked like a C.", imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "Y", description: "Thumb and pinky extended.", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "Z", description: "Index finger draws a Z.", imageUrl: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400", videoUrl: SAMPLE_VIDEO },
];

export const NUMBER_DATA: SignCard[] = [
  { letter: "0", description: "Form a zero circle.", imageUrl: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "1", description: "Index up, palm back.", imageUrl: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "2", description: "Index/Middle up, palm back.", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "3", description: "Thumb/Index/Middle extended.", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "4", description: "Four fingers up, thumb tucked.", imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "5", description: "All fingers spread wide.", imageUrl: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "6", description: "Touch thumb and pinky.", imageUrl: "https://images.unsplash.com/photo-1549068106-b024baf5062d?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "7", description: "Touch thumb and ring finger.", imageUrl: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "8", description: "Touch thumb and middle finger.", imageUrl: "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "9", description: "Touch thumb and index finger.", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "10", description: "Thumb up with side shake.", imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400", videoUrl: SAMPLE_VIDEO },
];

export const ALL_SIGNS = [...ALPHABET_DATA, ...NUMBER_DATA];

export const DICTIONARY_WORDS: SignCard[] = [
  ...ALL_SIGNS,
  { letter: "Hello", description: "Salute gesture from forehead.", imageUrl: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=400", videoUrl: SAMPLE_VIDEO },
  { letter: "Love", description: "Cross arms over chest.", imageUrl: "https://images.unsplash.com/photo-1518199266791-bc39e4d4325e?q=80&w=400", videoUrl: SAMPLE_VIDEO },
];