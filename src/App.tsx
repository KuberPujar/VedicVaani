import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { BookOpen, Scroll, Lightbulb, Sparkles, Home as HomeIcon, Settings as SettingsIcon, Search, ChevronRight, Menu } from 'lucide-react';
import { Language } from './types';
import { CATEGORIES, VEDIC_TEXTS } from './constants';
import { getVerseOfTheDay, getVedicTextContent, explainVedicConcept } from './services/geminiService';
import { getContent, saveContent, deleteContent } from './lib/db';
import { Download, Trash2, CheckCircle2, Volume2, VolumeX } from 'lucide-react';

// Components
const Navbar = ({ lang }: { lang: Language }) => {
  const location = useLocation();
  const navItems = [
    { path: '/', icon: HomeIcon, label: { en: 'Home', hi: 'होम', sa: 'गृहम्', kn: 'ಮನೆ', te: 'హోమ్', ta: 'முகப்பு', ml: 'ഹോം' } },
    { path: '/library', icon: BookOpen, label: { en: 'Library', hi: 'पुस्तकालय', sa: 'ग्रन्थालयः', kn: 'ಗ್ರಂಥಾಲಯ', te: 'లైబ్రరీ', ta: 'நூலகம்', ml: 'ലൈബ്രറി' } },
    { path: '/wisdom', icon: Sparkles, label: { en: 'Wisdom', hi: 'ज्ञान', sa: 'ज्ञानम्', kn: 'ಜ್ಞಾನ', te: 'జ్ఞానం', ta: 'ஞானம்', ml: 'ജ്ഞാനം' } },
    { path: '/settings', icon: SettingsIcon, label: { en: 'Settings', hi: 'सेटिंग्स', sa: 'व्यवस्था', kn: 'ಸೆಟ್ಟಿಂಗ್ಗಳು', te: 'సెట్టింగులు', ta: 'அமைப்புகள்', ml: 'ക്രമീകരണങ്ങൾ' } },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-natural-muted/90 backdrop-blur-md border-t border-natural-border pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${
                isActive ? 'text-natural-terra' : 'text-natural-text/40'
              }`}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] uppercase tracking-wider font-sans font-medium">
                {item.label[lang]}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

const Header = ({ lang }: { lang: Language }) => (
  <header className="sticky top-0 bg-natural-bg/90 backdrop-blur-md z-40 px-6 py-4 flex justify-between items-center border-b border-natural-border">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-natural-terra rounded-full flex items-center justify-center text-white text-xl shadow-inner shadow-black/10">
        ॐ
      </div>
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tighter text-natural-text leading-none">
          VedaVani
        </h1>
        <span className="text-[8px] uppercase tracking-[0.2em] text-natural-sage font-sans font-extrabold">
          {{
            en: 'The Eternal Knowledge',
            hi: 'सनातन ज्ञान',
            sa: 'सनातनं ज्ञानम्',
            kn: 'ಶಾಶ್ವತ ಜ್ಞಾನ',
            te: 'శాశ్వత జ్ఞానం',
            ta: 'நித்திய அறிவு',
            ml: 'ശാശ്വത ജ്ഞാനം'
          }[lang]}
        </span>
      </div>
    </div>
    <button className="text-natural-text/60 p-2 rounded-full border border-natural-border">
      <Search size={18} />
    </button>
  </header>
);

const Home = ({ lang }: { lang: Language }) => {
  const [verse, setVerse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [recentText, setRecentText] = useState<{ id: string, progress: number, title: string } | null>(null);

  useEffect(() => {
    getVerseOfTheDay(lang).then(data => {
      setVerse(data);
      setLoading(false);
    });

    // Check recent progress
    const allProgress = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
    const entries = Object.entries(allProgress) as [string, number][];
    if (entries.length > 0) {
      // Get the most recently updated one or just the one with highest progress > 0
      const inProgress = entries.filter(([_, p]) => p > 0 && p < 100);
      if (inProgress.length > 0) {
        const [id, progress] = inProgress[inProgress.length - 1];
        const text = VEDIC_TEXTS.find(t => t.id === id);
        if (text) {
          setRecentText({ id, progress, title: text.title[lang] || text.title.en });
        }
      }
    }
  }, [lang]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-4 px-6 space-y-8"
    >
      {/* Verse of the Day */}
      <section className="bg-white p-8 rounded-[48px] border border-natural-border shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-7xl font-bold italic group-hover:opacity-10 transition-opacity">
          ॐ
        </div>
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-natural-terra mb-6 block">
          {{
            en: 'Verse of the Day',
            hi: 'आज का श्लोक',
            sa: 'अद्यतनः श्लोकः',
            kn: 'ದಿನದ ಶ್ಲೋಕ',
            te: 'నేటి శ్లోకం',
            ta: 'இன்றைய சுலோகம்',
            ml: 'ഇന്നത്തെ ശ്ലോകം'
          }[lang]}
        </span>
        
        {loading ? (
          <div className="h-24 flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="text-natural-tan" size={24} />
            </motion.div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl leading-tight font-bold italic text-natural-text">
              {verse?.sanskrit}
            </h2>
            <p className="text-base font-sans text-natural-text/70 leading-relaxed italic">
              "{verse?.translation}"
            </p>
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-8 bg-natural-tan"></div>
              <span className="text-[10px] font-sans font-bold tracking-widest text-natural-text/40 uppercase">
                {verse?.source}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Continue Reading */}
      {recentText && (
        <section className="p-6 bg-natural-muted/50 border-2 border-dashed border-natural-tan/30 rounded-[32px] flex items-center justify-between">
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">📖</div>
            <div>
              <p className="text-sm font-bold">
                {{
                  en: 'Continue Reading',
                  hi: 'पढ़ना जारी रखें',
                  sa: 'पुनः पठतु',
                  kn: 'ಓದುವುದನ್ನು ಮುಂದುವರಿಸಿ',
                  te: 'చదవడం కొనసాగించండి',
                  ta: 'வாசிப்பைத் தொடரவும்',
                  ml: 'വായന തുടരുക'
                }[lang]}: {recentText.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-20 h-1 bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-natural-sage" style={{ width: `${recentText.progress}%` }} />
                </div>
                <p className="text-[10px] font-sans opacity-60 font-bold">{Math.round(recentText.progress)}%</p>
              </div>
            </div>
          </div>
          <Link to={`/reader/${recentText.id}`} className="px-6 py-2 bg-natural-text text-white rounded-full text-[10px] font-sans font-bold tracking-widest uppercase active:scale-95 transition-transform">
            {{
              en: 'Resume',
              hi: 'फिर से शुरू करें',
              sa: 'पुनः आरभताम्',
              kn: 'ಪುನರಾರಂಭಿಸಿ',
              te: 'మళ్లీ ప్రారంభించు',
              ta: 'மீண்டும் தொடங்கு',
              ml: 'വീണ്ടും തുടങ്ങുക'
            }[lang]}
          </Link>
        </section>
      )}

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-natural-text/40">
            {{
              en: 'Sacred Compendium',
              hi: 'प्राचीन ग्रंथ संग्रह',
              sa: 'ग्रन्थसङ्ग्रहः',
              kn: 'ಪವಿತ್ರ ಗ್ರಂಥಗಳ ಸಂಗ್ರಹ',
              te: 'పవిత్ర గ్రంథాల సంకలనం',
              ta: 'புனித நூல்களின் தொகுப்பு',
              ml: 'വിശുദ്ധ ഗ്രന്ഥങ്ങളുടെ ശേഖരം'
            }[lang]}
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <Link key={cat.id} to={`/category/${cat.id}`}>
              <motion.div
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.95 }}
                className={`p-6 rounded-[32px] flex flex-col justify-between h-44 shadow-sm border border-transparent hover:border-natural-tan transition-colors ${
                  idx === 0 ? 'bg-natural-sage text-white' : 
                  idx === 1 ? 'bg-natural-terra text-white' : 'bg-white border-natural-border'
                }`}
              >
                <div>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 ${idx < 2 ? 'bg-white/20' : 'bg-natural-muted'}`}>
                     {cat.icon === 'BookOpen' && <BookOpen size={20} />}
                     {cat.icon === 'Scroll' && <Scroll size={20} />}
                     {cat.icon === 'Lightbulb' && <Lightbulb size={20} />}
                     {cat.icon === 'Sparkles' && <Sparkles size={20} />}
                  </div>
                  <h4 className="text-lg font-bold leading-tight">{cat.name[lang] || cat.name.en}</h4>
                </div>
                <p className={`text-[10px] font-sans leading-snug ${idx < 2 ? 'opacity-80' : 'opacity-60'}`}>
                  {cat.description[lang] || cat.description.en}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

const Library = ({ lang }: { lang: Language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [progressData, setProgressData] = useState<Record<string, number>>({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
    setProgressData(data);
  }, []);
  
  const filteredTexts = VEDIC_TEXTS.filter(text => {
    const searchLow = searchTerm.toLowerCase();
    const title = (text.title[lang] || text.title.en || '').toLowerCase();
    const summary = (text.summary[lang] || text.summary.en || '').toLowerCase();
    return title.includes(searchLow) || summary.includes(searchLow);
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 pt-4 px-6 space-y-6"
    >
      <div className="space-y-4">
        <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-natural-text/40 pt-2">
          {{
            en: 'Ancient Library',
            hi: 'प्राचीन पुस्तकालय',
            sa: 'प्राचीनग्रन्थालयः',
            kn: 'ಪ್ರಾಚೀನ ಗ್ರಂಥಾಲಯ',
            te: 'పురాతన లైబ్రరీ',
            ta: 'பண்டைய நூலகம்',
            ml: 'പുരാതന ലൈബ്രറി'
          }[lang]}
        </h3>
        
        {/* Search Bar */}
        <div className="relative group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={{
              en: 'Search texts...',
              hi: 'ग्रंथ खोजें...',
              sa: 'ग्रन्थान् अन्विष्यतु...',
              kn: 'ಗ್ರಂಥಗಳನ್ನು ಹುಡುಕಿ...',
              te: 'గ్రంథాల కోసం వెతకండి...',
              ta: 'நூல்களைத் தேடுங்கள்...',
              ml: 'ഗ്രന്ഥങ്ങൾ തിരയുക...'
            }[lang]}
            className="w-full bg-white border border-natural-border rounded-2xl py-3 pl-11 pr-4 shadow-sm font-sans focus:ring-2 focus:ring-natural-tan/20 outline-none text-sm font-medium"
          />
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-natural-text/30 group-focus-within:text-natural-terra transition-colors" />
        </div>
      </div>

      <div className="space-y-4">
        {filteredTexts.length > 0 ? (
          filteredTexts.map((text) => {
            const progress = progressData[text.id] || 0;
            return (
              <Link key={text.id} to={`/reader/${text.id}`} className="block group">
                <div className="bg-white border border-natural-border rounded-3xl p-5 flex items-center justify-between shadow-sm group-hover:border-natural-tan transition-colors">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg">{text.title[lang] || text.title.en}</h3>
                      {progress > 0 && (
                        <span className="text-[9px] font-sans font-extrabold text-natural-terra">{Math.round(progress)}%</span>
                      )}
                    </div>
                    <p className="text-[10px] text-natural-text/60 font-sans uppercase tracking-wider">{text.summary[lang] || text.summary.en}</p>
                    {progress > 0 && (
                      <div className="w-full h-1 bg-natural-muted mt-2 rounded-full overflow-hidden">
                        <div className="h-full bg-natural-sage" style={{ width: `${progress}%` }} />
                      </div>
                    )}
                  </div>
                  <div className="ml-4 w-8 h-8 rounded-full bg-natural-muted flex items-center justify-center text-natural-text/40 group-hover:bg-natural-terra group-hover:text-white transition-colors">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            )
          })
        ) : (
          <div className="text-center py-12 space-y-2">
            <div className="text-4xl opacity-20">📜</div>
            <p className="text-sm font-sans text-natural-text/40 font-medium">
              {{
                en: 'No matching texts found',
                hi: 'कोई ग्रंथ नहीं मिला',
                sa: 'कोऽपि ग्रन्थः न प्राप्तः',
                kn: 'ಯಾವುದೇ ಗ್ರಂಥಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
                te: 'ఎటువంటి గ్రంథాలు కనిపించవు',
                ta: 'நூல்கள் எதுவும் கிடைக்கவில்லை',
                ml: 'ഗ്രന്ഥങ്ങളൊന്നും കണ്ടെത്തിയില്ല'
              }[lang]}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Settings = ({ lang, setLang }: { lang: Language, setLang: (l: Language) => void }) => {
  const languages: { id: Language, name: string, native: string }[] = [
    { id: 'en', name: 'English', native: 'English' },
    { id: 'hi', name: 'Hindi', native: 'हिन्दी' },
    { id: 'sa', name: 'Sanskrit', native: 'संस्कृतम्' },
    { id: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { id: 'te', name: 'Telugu', native: 'తెలుగు' },
    { id: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { id: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 pt-4 px-6 space-y-8"
    >
      <h2 className="text-3xl font-bold italic text-natural-terra">
        {{
          en: 'Settings',
          hi: 'सेटिंग्स',
          sa: 'व्यवस्था',
          kn: 'ಸೆಟ್ಟಿಂಗ್ಗಳು',
          te: 'సెట్టింగులు',
          ta: 'அமைப்புகள்',
          ml: 'ക്രമീകരണങ്ങൾ'
        }[lang]}
      </h2>
      
      <section className="space-y-4">
        <h3 className="text-xs font-sans font-extrabold uppercase tracking-widest text-natural-text/40">
          {{
            en: 'Language Selection',
            hi: 'भाषा चयन',
            sa: 'भाषाचयनम्',
            kn: 'ಭಾಷೆ ಆಯ್ಕೆ',
            te: 'భాష ఎంపిక',
            ta: 'மொழி தேர்வு',
            ml: 'ഭാഷാ തിരഞ്ഞെടുപ്പ്'
          }[lang]}
        </h3>
        <div className="bg-white border border-natural-border rounded-3xl overflow-hidden shadow-sm">
          {languages.map((l, index) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              className={`w-full flex items-center justify-between p-5 text-left border-b border-natural-muted/50 last:border-0 ${
                lang === l.id ? 'bg-natural-muted/30' : ''
              }`}
            >
              <div className="flex flex-col">
                <span className="font-sans font-bold text-sm tracking-tight">{l.native}</span>
                <span className="text-[10px] text-natural-text/40 uppercase font-bold tracking-widest">{l.name}</span>
              </div>
              {lang === l.id && <div className="w-5 h-5 rounded-full bg-natural-terra flex items-center justify-center text-white text-[10px]">✓</div>}
            </button>
          ))}
        </div>
      </section>

      <section className="p-10 bg-natural-muted/30 border-2 border-dashed border-natural-tan/30 rounded-[32px] text-center">
         <p className="text-xs text-natural-text/60 font-sans font-medium leading-relaxed italic uppercase tracking-wider">
            {{
              en: '"Knowledge is the most precious treasure."',
              hi: '"ज्ञान सबसे अनमोल खजाना है।"',
              sa: '"ज्ञानं परमं धनम्।"',
              kn: '"ಜ್ಞಾನವೇ ಪರಮ ನಿಧಿ."',
              te: '"జ్ఞానమే పరమ నిధి."',
              ta: '"அறிவே சிறந்த செல்வம்."',
              ml: '"അറിവ് ഏറ്റവും വിലപ്പെട്ട നിധിയാണ്."'
            }[lang]}
         </p>
      </section>
    </motion.div>
  );
}

const CategoryDetail = ({ lang }: { lang: Language }) => {
  const { id } = useParams<{ id: string }>();
  const category = CATEGORIES.find(c => c.id === id);
  const texts = VEDIC_TEXTS.filter(t => t.categoryId === id);
  const [progressData, setProgressData] = useState<Record<string, number>>({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
    setProgressData(data);
  }, []);

  if (!category) return <div className="p-8 text-center text-stone-400 font-sans">
    {{
      en: 'Category not found',
      hi: 'श्रेणी नहीं मिली',
      sa: 'वर्गः न लब्धः',
      kn: 'ವರ್ಗ ಕಂಡುಬಂದಿಲ್ಲ',
      te: 'వర్గం కనుగొనబడలేదు',
      ta: 'வகை கிடைக்கவில்லை',
      ml: 'വിഭാഗം കണ്ടെത്തിയില്ല'
    }[lang]}
  </div>;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pb-24 pt-4 px-6 space-y-6 text-natural-text"
    >
      <div className="flex items-center space-x-2 text-natural-text/30 mb-2">
        <Link to="/" className="text-[10px] font-sans font-extrabold uppercase tracking-widest hover:text-natural-terra transition-colors">
          {{
            en: 'Home',
            hi: 'होम',
            sa: 'गृहम्',
            kn: 'ಮನೆ',
            te: 'హోమ్',
            ta: 'முகப்பு',
            ml: 'ഹോം'
          }[lang]}
        </Link>
        <ChevronRight size={10} />
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest">{category.name[lang] || category.name.en}</span>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-3xl font-bold italic text-natural-terra">{category.name[lang] || category.name.en}</h2>
        <p className="text-natural-text/60 font-sans text-sm leading-relaxed">{category.description[lang] || category.description.en}</p>
      </div>

      <div className="space-y-4 pt-4">
        {texts.map((text) => {
          const progress = progressData[text.id] || 0;
          return (
            <Link key={text.id} to={`/reader/${text.id}`} className="block group">
              <div className="bg-white border border-natural-border rounded-[32px] p-6 flex items-center justify-between shadow-sm group-active:scale-[0.98] transition-all hover:border-natural-tan">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg group-hover:text-natural-terra transition-colors">{text.title[lang] || text.title.en}</h3>
                    {progress > 0 && (
                      <span className="text-[9px] font-sans font-extrabold text-natural-terra">{Math.round(progress)}%</span>
                    )}
                  </div>
                  <p className="text-[10px] uppercase font-sans font-bold tracking-widest text-natural-text/30">{text.summary[lang] || text.summary.en}</p>
                  {progress > 0 && (
                    <div className="w-full h-1 bg-natural-muted mt-2 rounded-full overflow-hidden">
                      <div className="h-full bg-natural-sage" style={{ width: `${progress}%` }} />
                    </div>
                  )}
                </div>
                <div className="bg-natural-muted ml-4 w-8 h-8 rounded-full flex items-center justify-center text-natural-text/40 group-hover:bg-natural-terra group-hover:text-white transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};

const Reader = ({ lang }: { lang: Language }) => {
  const { id } = useParams<{ id: string }>();
  const textInfo = VEDIC_TEXTS.find(t => t.id === id);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [currentChapter, setCurrentChapter] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleReadAloud = () => {
    if (!textInfo) return;
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(content.replace(/[#*`]/g, ''));
      const langCodes: Record<Language, string> = {
        en: 'en-IN', // Prefer Indian English
        hi: 'hi-IN',
        sa: 'hi-IN',
        kn: 'kn-IN',
        te: 'te-IN',
        ta: 'ta-IN',
        ml: 'ml-IN'
      };
      
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.lang.startsWith(langCodes[lang]) && v.name.includes('India')) 
                          || voices.find(v => v.lang.startsWith(langCodes[lang]));
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      
      utterance.lang = langCodes[lang];
      utterance.rate = 0.85; // Slightly slower for better clarity in sacred texts
      utterance.pitch = 1.0;
      utterance.onend = () => setIsReading(false);
      window.speechSynthesis.speak(utterance);
      setIsReading(true);
    }
  };

  useEffect(() => {
    const loadContent = async () => {
      if (textInfo && id) {
        setLoading(true);
        const cachedKey = `${id}_${lang}_${currentChapter || 'default'}`;
        
        const cachedContent = await getContent(cachedKey);
        
        if (cachedContent) {
          setContent(cachedContent);
          setIsDownloaded(true);
          setLoading(false);
        } else {
          setIsDownloaded(false);
          const res = await getVedicTextContent(textInfo.title.en, lang, currentChapter || undefined);
          setContent(res || 'Content not found.');
          setLoading(false);
        }
      }
    };
    loadContent();
  }, [id, lang, textInfo, currentChapter]);

  const toggleDownload = async () => {
    if (!id || !content || !textInfo) return;
    const cachedKey = `${id}_${lang}_${currentChapter || 'default'}`;

    if (isDownloaded) {
      await deleteContent(cachedKey);
      setIsDownloaded(false);
    } else {
      setDownloading(true);
      await saveContent(cachedKey, content);
      setTimeout(() => {
        setIsDownloaded(true);
        setDownloading(false);
      }, 500);
    }
  };

  useEffect(() => {
    if (loading || !id || !textInfo) return;

    const mainElement = document.querySelector('main');
    if (!mainElement) return;

    // Restore scroll position
    const allProgress = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
    const savedProgress = allProgress[id] || 0;
    
    const timeoutId = setTimeout(() => {
      if (savedProgress > 0 && savedProgress < 100) {
        const { scrollHeight, clientHeight } = mainElement;
        const targetScroll = (savedProgress / 100) * (scrollHeight - clientHeight);
        mainElement.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }, 100);

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = mainElement;
      const totalScrollable = scrollHeight - clientHeight;
      if (totalScrollable <= 0) return;
      
      const progress = (scrollTop / totalScrollable) * 100;
      
      const currentProgress = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
      if (Math.abs((currentProgress[id] || 0) - progress) > 1 || progress > 99) {
        if (currentProgress[id] !== 100) {
           currentProgress[id] = progress;
           localStorage.setItem('vedic_progress', JSON.stringify(currentProgress));
        }
      }
    };

    mainElement.addEventListener('scroll', handleScroll);
    return () => {
      mainElement.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [id, loading, textInfo]);

  if (!textInfo) return <div className="p-8 text-center text-stone-400 font-sans">Text not found</div>;

  const translateChapter = (item: string) => {
    const translations: Record<string, Record<Language, string>> = {
      'Mandala': { en: 'Mandala', hi: 'मंडल', sa: 'मण्डलम्', kn: 'ಮಂಡಲ', te: 'మండలం', ta: 'மண்டலம்', ml: 'മണ്ഡലം' },
      'Chapter': { en: 'Chapter', hi: 'अध्याय', sa: 'अध्यायः', kn: 'ಅಧ್ಯಾಯ', te: 'అధ్యాయం', ta: 'அத்தியாயம்', ml: 'അധ്യായം' },
      'Book': { en: 'Book', hi: 'पुस्तक', sa: 'पुस्तकम्', kn: 'ಪುಸ್ತಕ', te: 'పుస్తకం', ta: 'புத்தகம்', ml: 'പുസ്തകം' },
      'Skanda': { en: 'Skanda', hi: 'स्कंध', sa: 'स्कन्धः', kn: 'ಸ್ಕಂದ', te: 'స్కంధం', ta: 'ஸ்கந்தம்', ml: 'സ്കന്ധം' },
      'Kanda': { en: 'Kanda', hi: 'कांड', sa: 'काण्डम्', kn: 'ಕಾಂಡ', te: 'కాండం', ta: 'காண்டம்', ml: 'കാണ്ഡം' },
      'Archika': { en: 'Archika', hi: 'आर्चिक', sa: 'आर्चिकम्', kn: 'ಆರ್ಚಿಕ', te: 'ఆర్చిక', ta: 'ஆர்சிக', ml: 'ആർച്ചിക' },
      'Stobha': { en: 'Stobha', hi: 'स्तोभ', sa: 'स्तोभः', kn: 'ಸ್ತೋಭ', te: 'స్తోభ', ta: 'ஸ்தோப', ml: 'സ്തോഭ' },
      'Gana': { en: 'Gana', hi: 'गान', sa: 'गानम्', kn: 'ಗಾನ', te: 'గానం', ta: 'கானம்', ml: 'ഗാനം' },
      'Bhaga': { en: 'Part', hi: 'भाग', sa: 'भागः', kn: 'ಭಾಗ', te: 'భాగం', ta: 'பாகம்', ml: 'ഭാഗം' },
      'Parva': { en: 'Section', hi: 'पर्व', sa: 'पर्व', kn: 'ಪರ್ವ', te: 'పర్వం', ta: 'பருவம்', ml: 'പർവ്വം' },
      'Khanda': { en: 'Section', hi: 'खंड', sa: 'खण्डः', kn: 'ಖಂಡ', te: 'ಖಂಡಂ', ta: 'காண்டம்', ml: 'ഖണ്ഡം' },
      'Saṁhitā': { en: 'Samhita', hi: 'संहिता', sa: 'संहिता', kn: 'ಸಂಹಿತೆ', te: 'సంహిత', ta: 'சம்ஹிதை', ml: 'സംഹിത' }
    };

    const parts = item.split(' ');
    if (parts.length >= 2) {
      const term = parts[0];
      const number = parts[parts.length - 1];
      if (translations[term]) {
        return `${translations[term][lang] || term} ${number}`;
      }
    }
    return item;
  };

  const textItems = Array.isArray(textInfo.items) 
    ? textInfo.items 
    : (textInfo.items?.[lang] || textInfo.items?.en || []);

  const markAsFinished = () => {
    const currentProgress = JSON.parse(localStorage.getItem('vedic_progress') || '{}');
    currentProgress[id!] = 100;
    localStorage.setItem('vedic_progress', JSON.stringify(currentProgress));
    
    const messages: Record<Language, string> = {
      en: 'Completed!',
      hi: 'पूर्ण हुआ!',
      sa: 'सिद्धम्!',
      kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ!',
      te: 'పూర్తయింది!',
      ta: 'முடிந்தது!',
      ml: 'പൂർത്തിയായി!'
    };
    alert(messages[lang]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pb-24 pt-4 px-6 space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-natural-text/30 text-[10px] font-sans font-extrabold uppercase tracking-widest">
          <Link to="/library" className="hover:text-natural-terra transition-colors">
            {{
              en: 'Library',
              hi: 'पुस्तकालय',
              sa: 'ग्रन्थालयः',
              kn: 'ಗ್ರಂಥಾಲಯ',
              te: 'లైబ్రరీ',
              ta: 'நூலகம்',
              ml: 'ലൈബ്രറി'
            }[lang]}
          </Link>
          <ChevronRight size={10} />
          <span className="truncate max-w-[120px]">{textInfo.title[lang] || textInfo.title.en}</span>
        </div>
        <button 
          onClick={markAsFinished}
          className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-natural-sage bg-natural-sage/10 px-3 py-1 rounded-full flex items-center gap-1"
        >
          <CheckCircle2 size={12} />
          {{
            en: 'Finish',
            hi: 'पूर्ण',
            sa: 'सिद्धम्',
            kn: 'ಪೂರ್ಣಗೊಳಿಸಿ',
            te: 'పూర్తి చేయండి',
            ta: 'முடிக்கவும்',
            ml: 'പൂർത്തിയാക്കുക'
          }[lang]}
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold italic text-natural-terra leading-tight">
          {textInfo.title[lang] || textInfo.title.en}
          {currentChapter && <span className="block text-xl opacity-60 mt-1">{translateChapter(currentChapter)}</span>}
        </h2>
        
        {textItems.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setCurrentChapter(null)}
              className={`whitespace-nowrap px-4 py-2 rounded-2xl text-[10px] font-sans font-bold uppercase tracking-widest transition-all ${
                currentChapter === null ? 'bg-natural-terra text-white' : 'bg-natural-muted text-natural-text/40'
              }`}
            >
              {{
                en: 'Summary',
                hi: 'सारांश',
                sa: 'सारांशः',
                kn: 'ಸಾರಾಂಶ',
                te: 'సారాంశం',
                ta: 'சுருக்கம்',
                ml: 'സംഗ്രഹം'
              }[lang]}
            </button>
            {textItems.map((item) => (
              <button
                key={item}
                onClick={() => setCurrentChapter(item)}
                className={`whitespace-nowrap px-4 py-2 rounded-2xl text-[10px] font-sans font-bold uppercase tracking-widest transition-all ${
                  currentChapter === item ? 'bg-natural-terra text-white' : 'bg-natural-muted text-natural-text/40'
                }`}
              >
                {translateChapter(item)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-2 sticky top-[88px] z-20">
          <button 
            onClick={handleReadAloud}
            disabled={loading || !content}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-[24px] text-[10px] font-sans font-extrabold uppercase tracking-widest transition-all shadow-sm ${
              isReading ? 'bg-natural-terra text-white' : 'bg-white text-natural-terra border border-natural-border'
            } active:scale-95`}
          >
            {isReading ? <VolumeX size={14} /> : <Volume2 size={14} />}
            {isReading ? (
              {
                en: 'Stop Listening',
                hi: 'पढ़ना बंद करें',
                sa: 'विरामः',
                kn: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
                te: 'వినడం ఆపండి',
                ta: 'கேட்பதை நிறுத்துங்கள்',
                ml: 'കേൾക്കുന്നത് നിർത്തുക'
              }[lang]
            ) : (
              {
                en: 'Read Aloud',
                hi: 'बोलकर पढ़ें',
                sa: 'पठतु',
                kn: 'ಗಟ್ಟಿಯಾಗಿ ಓದಿ',
                te: 'బిగ్గరగా చదవండి',
                ta: 'உரக்கப் படிக்கவும்',
                ml: 'ഉച്ചത്തിൽ വായിക്കുക'
              }[lang]
            )}
          </button>
          <button 
            onClick={() => {
              const cachedKey = `${id}_${lang}_${currentChapter || 'default'}`;
              deleteContent(cachedKey).then(() => {
                setLoading(true);
                getVedicTextContent(textInfo.title.en, lang, currentChapter || undefined).then(res => {
                  setContent(res || 'Content not found.');
                  setLoading(false);
                  setIsDownloaded(false);
                });
              });
            }}
            disabled={loading}
            className="w-12 flex items-center justify-center rounded-[24px] bg-white text-natural-terra border border-natural-border active:scale-95 transition-transform"
            title="Refresh Content"
          >
            <motion.div animate={loading ? { rotate: 360 } : {}} transition={{ repeat: Infinity, duration: 1 }}>
              <Sparkles size={18} />
            </motion.div>
          </button>
          <button 
            onClick={toggleDownload}
            disabled={loading || downloading}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-[24px] text-[10px] font-sans font-extrabold uppercase tracking-widest transition-all shadow-sm ${
              isDownloaded ? 'bg-natural-sage text-white' : 'bg-white text-natural-sage border border-natural-border'
            } active:scale-95`}
          >
            {downloading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Sparkles size={14} />
              </motion.div>
            ) : isDownloaded ? <Trash2 size={14} /> : <Download size={14} />}
            {downloading ? (
              { en: 'Saving...', hi: 'सहेज रहा है...', sa: 'रक्षन्...', kn: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...', te: 'సేవ్ అవుతోంది...', ta: 'சேமிக்கிறது...', ml: 'സേവ് ചെയ്യുന്നു...' }[lang]
            ) : isDownloaded ? (
              { en: 'Remove Offline', hi: 'ऑफ़लाइन हटाएं', sa: 'अपसारयतु', kn: 'ಆಫ್‌ಲೈನ್ ತೆಗೆದುಹಾಕಿ', te: 'ఆఫ్‌లైన్ తీసివేయండి', ta: 'ஆஃப்லைனை நீக்கு', ml: 'ഓഫ്‌ലൈൻ നീക്കം ചെയ്യുക' }[lang]
            ) : (
              { en: 'Save Offline', hi: 'ऑफ़लाइन सहेजें', sa: 'रक्षतु', kn: 'ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ', te: 'ఆఫ్‌లైన్ సేవ్ చేయండి', ta: 'ஆஃப்லைனில் சேமிக்கவும்', ml: 'ഓഫ്‌ലൈനിൽ സേവ് ചെയ്യുക' }[lang]
            )}
          </button>
      </div>

      {isDownloaded && !loading && (
        <div className="flex items-center gap-2 text-[10px] text-natural-sage font-sans font-bold uppercase tracking-widest bg-natural-sage/5 px-4 py-2 rounded-full w-fit">
          <CheckCircle2 size={12} />
          {{
            en: 'Available Offline',
            hi: 'ऑफ़लाइन उपलब्ध',
            sa: 'सञ्चितम्',
            kn: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಿದೆ',
            te: 'ఆఫ్‌లైన్‌లో అందుబాటులో ఉంది',
            ta: 'ஆஃப்லைனில் கிடைக்கிறது',
            ml: 'ഓഫ്‌ലൈനിൽ ലഭ്യമാണ്'
          }[lang]}
        </div>
      )}

      <div className="bg-white border border-natural-border rounded-[48px] p-8 shadow-sm relative overflow-hidden ring-1 ring-black/[0.02]">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-9xl font-bold italic">
          ॐ
        </div>
        {loading ? (
          <div className="space-y-4 py-4 animate-in fade-in duration-500">
            <div className="h-6 bg-natural-muted/50 rounded-full w-3/4 animate-pulse" />
            <div className="space-y-3">
              <div className="h-4 bg-natural-muted/30 rounded-full w-full animate-pulse delay-75" />
              <div className="h-4 bg-natural-muted/30 rounded-full w-5/6 animate-pulse delay-150" />
              <div className="h-4 bg-natural-muted/30 rounded-full w-full animate-pulse delay-300" />
              <div className="h-4 bg-natural-muted/30 rounded-full w-4/5 animate-pulse delay-500" />
              <div className="h-4 bg-natural-muted/30 rounded-full w-2/3 animate-pulse delay-700" />
            </div>
            <div className="h-40 bg-natural-muted/10 rounded-3xl w-full animate-pulse mt-8 border border-natural-muted/20" />
          </div>
        ) : (
          <div className="markdown-body prose prose-stone max-w-none text-natural-text font-serif leading-relaxed relative z-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </div>
      
      <div className="flex justify-center pt-8">
        <div className="w-12 h-1 px-4 bg-natural-tan/30 rounded-full" />
      </div>
    </motion.div>
  );
};

const Wisdom = ({ lang }: { lang: Language }) => {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const resp = await explainVedicConcept(query, lang);
      setAnswer(resp || '');
    } catch (err) {
      console.error(err);
      setAnswer('Sorry, I could not fetch that knowledge right now.');
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24 pt-4 px-6 space-y-8"
    >
      <section className="space-y-2">
        <h2 className="text-3xl font-bold italic text-natural-terra">
          {{
            en: 'Vedic Wisdom',
            hi: 'वैदिक ज्ञान',
            sa: 'वैदिकज्ञानम्',
            kn: 'ವೈದಿಕ ಜ್ಞಾನ',
            te: 'వైదిక జ్ఞానం',
            ta: 'வைதிக ஞானம்',
            ml: 'വൈദിക ജ്ഞാനം'
          }[lang]}
        </h2>
        <p className="text-natural-text/60 font-sans text-xs uppercase font-extrabold tracking-widest">
          {{
            en: 'Ask anything about the Vedas',
            hi: 'वेदों के बारे में कुछ भी पूछें',
            sa: 'वेदानां विषये किमपि पृच्छतु',
            kn: 'ವೇದಗಳ ಬಗ್ಗೆ ಎನಾದರೂ ಕೇಳಿ',
            te: 'వేదాల గురించి ఏదైనా అడగండి',
            ta: 'வேதங்களைப் பற்றி எதையும் கேளுங்கள்',
            ml: 'വേദങ്ങളെക്കുറിച്ച് എന്തും ചോദിക്കുക'
          }[lang]}
        </p>
      </section>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={{
              en: 'e.g. What is Dharma?',
              hi: 'जैसे: धर्म क्या है?',
              sa: 'यथा: धर्मः किम्?',
              kn: 'ಉದಾ: ಧರ್ಮ ಎಂದರೇನು?',
              te: 'ఉదా: ధర్మం అంటే ఏమిటి?',
              ta: 'உதாரணமாக: தர்மம் என்றால் என்ன?',
              ml: 'ഉദാഹരണത്തിന്: ധർമ്മം എന്നാൽ എന്ത്?'
            }[lang]}
            className="w-full bg-white border border-natural-border rounded-[32px] p-6 pr-16 shadow-sm font-sans focus:ring-2 focus:ring-natural-tan/20 outline-none text-sm font-medium tracking-tight"
          />
          <button 
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-natural-text text-white p-3 rounded-2xl shadow-lg active:scale-95 transition-transform"
            disabled={loading}
          >
            <Sparkles size={18} />
          </button>
        </div>
      </form>

      <AnimatePresence>
        {(loading || answer) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-natural-border rounded-[48px] p-8 shadow-sm space-y-4 relative overflow-hidden"
          >
            {loading ? (
              <div className="flex flex-col items-center py-12 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-natural-tan/20 rounded-full"></div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="relative z-10 bg-natural-muted w-14 h-14 rounded-full flex items-center justify-center"
                  >
                    <Sparkles className="text-natural-tan" size={28} />
                  </motion.div>
                </div>
                <p className="text-[10px] text-natural-text/40 font-sans font-extrabold uppercase tracking-widest text-center">Consulting the ancient portals of knowledge...</p>
              </div>
            ) : (
              <div className="markdown-body prose prose-stone max-w-none text-natural-text font-serif leading-relaxed relative z-10">
                <ReactMarkdown>{answer}</ReactMarkdown>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  return (
    <Router>
      <div className="min-h-screen bg-natural-bg max-w-lg mx-auto relative shadow-2xl overflow-x-hidden flex flex-col text-natural-text">
        <Header lang={lang} />
        
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home lang={lang} />} />
              <Route path="/library" element={<Library lang={lang} />} />
              <Route path="/settings" element={<Settings lang={lang} setLang={setLang} />} />
              <Route path="/wisdom" element={<Wisdom lang={lang} />} />
              <Route path="/category/:id" element={<CategoryDetail lang={lang} />} />
              <Route path="/reader/:id" element={<Reader lang={lang} />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Navbar lang={lang} />
      </div>
    </Router>
  );
}



