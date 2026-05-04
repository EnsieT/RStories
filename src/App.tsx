import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Star, Home, Heart, Sparkles, Feather, Bird, Trees, Smile, Coffee, ChevronLeft, Sun, Music, Flower } from 'lucide-react';
import { getStory, StoryData } from './services/stories';
import { saveFavorite, removeFavorite, getFavorites, StoryRecord } from './services/db';

const THEMES = [
  { id: 'krishna', label: 'Little Krishna', icon: Coffee, color: 'bg-yellow-300 text-yellow-900 border-yellow-400', prompt: "Little baby Krishna and his love for butter." },
  { id: 'monkey', label: 'The Wise Monkey', icon: Trees, color: 'bg-emerald-300 text-emerald-900 border-emerald-400', prompt: "A friendly monkey who lives in a jamun tree." },
  { id: 'elephant', label: 'Friendly Elephant', icon: Smile, color: 'bg-sky-300 text-sky-900 border-sky-400', prompt: "A helpful elephant who makes friends in the jungle." },
  { id: 'peacock', label: 'Dancing Peacock', icon: Feather, color: 'bg-fuchsia-300 text-fuchsia-900 border-fuchsia-400', prompt: "A beautiful peacock dancing in the rain." },
  { id: 'crow', label: 'Thirsty Crow', icon: Bird, color: 'bg-indigo-300 text-indigo-900 border-indigo-400', prompt: "A clever thirsty crow who finds water." },
  { id: 'ganesha', label: 'Baby Ganesha', icon: Flower, color: 'bg-orange-300 text-orange-900 border-orange-400', prompt: "Little baby Ganesha eating sweets." },
  { id: 'hanuman', label: 'Baby Hanuman', icon: Sun, color: 'bg-red-300 text-red-900 border-red-400', prompt: "Baby Hanuman jumping to catch the sun." },
  { id: 'flute', label: 'Magic Flute', icon: Music, color: 'bg-teal-300 text-teal-900 border-teal-400', prompt: "Little Krishna playing his beautiful flute." },
];

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', flag: '🇮🇳' },
  { code: 'gu', label: 'Gujarati', flag: '🎪' },
];

export default function App() {
  const [view, setView] = useState<'home' | 'loading' | 'story' | 'favorites'>('home');
  const [language, setLanguage] = useState('en');
  const [activeStory, setActiveStory] = useState<StoryRecord | null>(null);
  const [favorites, setFavorites] = useState<StoryRecord[]>([]);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    loadFavorites();
    
    // Trigger voice loading early to ensure they are available
    if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.getVoices();
    }
    
    // Stop speaking when unmounting or changing views
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const loadFavorites = async () => {
    try {
      const favs = await getFavorites();
      setFavorites(favs);
    } catch (e) {
      console.error("Could not load favorites");
    }
  };

  const handleGenerate = async (themeId: string) => {
    setView('loading');
    setLoadingMsg("Opening the magical book... ✨");
    window.speechSynthesis.cancel();
    setIsPlaying(false);

    try {
      setTimeout(() => setLoadingMsg("Here comes the story! 📖"), 600);

      const generated: StoryData = await getStory(themeId, language);
      const newStory: StoryRecord = {
        id: `${themeId}-${language}-${Date.now()}`,
        theme: themeId,
        language,
        title: generated.title,
        storyText: generated.storyText,
        images: generated.images,
        createdAt: Date.now()
      };
      
      setTimeout(() => {
        setActiveStory(newStory);
        setView('story');
      }, 1200);
    } catch (err) {
      console.error(err);
      alert("Oops! Something went wrong getting Roohi's story. Let's try again!");
      setView('home');
    }
  };

  const toggleFavorite = async (story: StoryRecord) => {
    const isFav = favorites.some(f => f.id === story.id);
    if (isFav) {
      await removeFavorite(story.id);
    } else {
      await saveFavorite(story);
    }
    await loadFavorites();
  };

  const playAudio = (text: string, lang: string) => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    let targetLangCode = 'en-IN';
    if (lang === 'hi') targetLangCode = 'hi-IN';
    else if (lang === 'gu') targetLangCode = 'gu-IN';
    
    utterance.lang = targetLangCode;
    
    // Try to find a matching voice if available
    const voices = window.speechSynthesis.getVoices();
    const targetVoice = voices.find(v => v.lang.startsWith(lang));
    if (targetVoice) {
      utterance.voice = targetVoice;
    }
    
    utterance.rate = 0.85; // slower for kids
    utterance.pitch = 1.1; // gentle
    
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);

    // Add Media Session API for lock screen / background controls (where supported)
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: activeStory ? activeStory.title : 'Roohi\'s Story',
        artist: 'Roohi\'s Stories',
        album: 'Storytime'
      });

      navigator.mediaSession.setActionHandler('play', () => {
        window.speechSynthesis.resume();
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        window.speechSynthesis.pause();
        setIsPlaying(false);
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        stopAudio();
      });
    }
  };

  const stopAudio = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const isFavorite = activeStory ? favorites.some(f => f.id === activeStory.id) : false;

  return (
    <div className="min-h-screen bg-rose-50 font-sans selection:bg-rose-200">
      
      {/* Top Navigation */}
      <header className="bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-rose-100 shadow-sm px-4 py-3 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer touch-manipulation" 
          onClick={() => { stopAudio(); setView('home'); }}
        >
          <div className="bg-rose-400 text-white p-2 rounded-2xl w-10 h-10 flex items-center justify-center font-bold text-xl shadow-inner">
            R
          </div>
          <h1 className="text-xl font-bold text-rose-600 tracking-tight">Roohi's Stories</h1>
        </div>
        
        {view !== 'favorites' && (
          <button 
            onClick={() => { stopAudio(); setView('favorites'); }}
            className="flex items-center gap-2 px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-full font-medium transition-colors shadow-sm"
          >
            <Star size={18} className="fill-amber-400 stroke-amber-500" />
            <span className="hidden sm:inline">Favorites</span>
          </button>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 pb-32">
        {view === 'home' && (
          <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
            
            <div className="text-center space-y-4 pt-4">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
                Hello, <span className="text-rose-500">Roohi!</span> 🌱
              </h2>
              <p className="text-lg text-slate-600 max-w-lg mx-auto">
                What kind of story would you like to hear today? Pick a language and a friend to begin.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 max-w-md mx-auto">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Choose Language</h3>
              <div className="flex gap-3 justify-center">
                {LANGUAGES.map(l => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`flex-1 py-3 px-4 rounded-2xl font-bold transition-all ${
                      language === l.code 
                        ? 'bg-rose-500 text-white shadow-md scale-105' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <div className="text-2xl mb-1">{l.flag}</div>
                    <div>{l.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => handleGenerate(theme.id)}
                  className={`relative overflow-hidden group flex flex-col items-center justify-center p-6 sm:p-8 rounded-[2rem] border-4 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${theme.color} shadow-sm hover:shadow-xl`}
                >
                  <div className="bg-white/40 p-4 rounded-full mb-4 group-hover:rotate-12 transition-transform">
                    <theme.icon size={48} strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-lg sm:text-xl text-center leading-tight">
                    {theme.label}
                  </h3>
                  
                  {/* Decorative shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'loading' && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-8 animate-in fade-in zoom-in-95">
            <div className="relative">
              <div className="w-24 h-24 border-8 border-rose-200 border-t-rose-500 rounded-full animate-spin"></div>
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-rose-400" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-700">{loadingMsg}</h2>
          </div>
        )}

        {view === 'favorites' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setView('home')} className="p-3 bg-white rounded-full shadow-sm hover:bg-slate-50">
                <ChevronLeft size={24} className="text-slate-600" />
              </button>
              <h2 className="text-3xl font-extrabold text-slate-800">Favorite Stories</h2>
            </div>

            {favorites.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                <Heart size={48} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-500 text-lg">No favorite stories yet.<br/>Go make some magical memories!</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {favorites.map(fav => (
                  <div 
                    key={fav.id} 
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => { setActiveStory(fav); setView('story'); }}
                  >
                    <div className="h-48 bg-slate-100 relative">
                      {fav.images[0] && (
                        <img src={fav.images[0]} alt={fav.title} className="w-full h-full object-cover" />
                      )}
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-amber-600 uppercase tracking-wider">
                        {LANGUAGES.find(l => l.code === fav.language)?.label || 'En'}
                      </div>
                    </div>
                    <div className="p-5 flex justify-between items-center">
                      <h3 className="font-bold text-xl text-slate-800 line-clamp-1">{fav.title}</h3>
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleFavorite(fav); }}
                        className="p-2 shrink-0 bg-amber-50 rounded-full"
                      >
                        <Star size={20} className="fill-amber-400 stroke-amber-500" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'story' && activeStory && (
          <div className="bg-white rounded-[2.5rem] p-4 sm:p-8 shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-8">
            <div className="flex justify-between items-center mb-6">
              <button 
                onClick={() => { stopAudio(); setView('home'); }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full font-bold transition-colors"
              >
                <ChevronLeft size={20} />
                <span className="hidden sm:inline">Back</span>
              </button>
              
              <button 
                onClick={() => toggleFavorite(activeStory)}
                className={`p-3 rounded-full transition-all ${isFavorite ? 'bg-amber-100' : 'bg-slate-100 hover:bg-amber-50'}`}
              >
                <Star size={24} className={isFavorite ? "fill-amber-400 stroke-amber-500" : "stroke-slate-400"} />
              </button>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-6 text-center">
              {activeStory.title}
            </h2>

            {/* Photo Scroller */}
            {activeStory.images && activeStory.images.length > 0 && (
              <div className="w-full mb-8">
                <div className="flex overflow-x-auto gap-4 pb-6 snap-x snap-mandatory hide-scrollbar">
                  {activeStory.images.map((img, idx) => (
                    <div key={idx} className="w-[85vw] sm:w-[400px] shrink-0 snap-center relative">
                      <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md border-4 border-white bg-slate-100">
                        <img 
                          src={img} 
                          alt={`${activeStory.title} scene ${idx + 1}`} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                {activeStory.images.length > 1 && (
                  <p className="text-center text-slate-400 text-sm font-medium uppercase tracking-wider flex items-center justify-center gap-2">
                    <ChevronLeft size={16} /> Swipe to see pictures <ChevronLeft size={16} className="rotate-180" />
                  </p>
                )}
              </div>
            )}

            {/* Play Button High-Visibility */}
            <div className="flex justify-center mb-8 sticky top-20 z-40">
              <button
                onClick={() => playAudio(activeStory.storyText, activeStory.language)}
                className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg text-white shadow-lg transition-transform hover:scale-105 active:scale-95 ${
                  isPlaying ? 'bg-slate-800 hover:bg-slate-900' : 'bg-rose-500 hover:bg-rose-600'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square fill="currentColor" size={24} /> Stop Reading
                  </>
                ) : (
                  <>
                    <Play fill="currentColor" size={24} /> Read to Roohi
                  </>
                )}
              </button>
            </div>

            <div className="prose prose-lg sm:prose-xl mx-auto text-slate-700 font-medium leading-relaxed pb-8">
              {activeStory.storyText.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Global CSS overrides for the hide-scrollbar inside App.tsx */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}

