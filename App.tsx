import React, { useState, useEffect } from 'react';
import { BibleTranslation, LoadingState, ScriptureResponse, NameMeaningResponse, DailyChapterResponse } from './types';
import { getScripture, getNameMeaning, getDailyChapter } from './services/geminiService';
import DonationModal from './components/DonationModal';
import TestimonySection from './components/TestimonySection';
import { BookOpen, Search, Sparkles, Heart, Menu, X, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [activeTab, setActiveTab] = useState<'read' | 'names' | 'devotional'>('read');
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Read State
  const [reference, setReference] = useState('');
  const [translation, setTranslation] = useState<BibleTranslation>(BibleTranslation.NIV);
  const [scriptureData, setScriptureData] = useState<ScriptureResponse | null>(null);
  const [readLoading, setReadLoading] = useState<LoadingState>('idle');

  // Name State
  const [nameInput, setNameInput] = useState('');
  const [nameData, setNameData] = useState<NameMeaningResponse | null>(null);
  const [nameLoading, setNameLoading] = useState<LoadingState>('idle');

  // Daily State
  const [dailyData, setDailyData] = useState<DailyChapterResponse | null>(null);
  const [dailyLoading, setDailyLoading] = useState<LoadingState>('idle');

  // Initial Load - Get Daily Chapter
  useEffect(() => {
    handleDailyChapter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handlers
  const handleScriptureSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reference) return;
    setReadLoading('loading');
    try {
      const data = await getScripture(reference, translation);
      setScriptureData(data);
      setReadLoading('success');
    } catch (error) {
      setReadLoading('error');
    }
  };

  const handleNameSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput) return;
    setNameLoading('loading');
    try {
      const data = await getNameMeaning(nameInput);
      setNameData(data);
      setNameLoading('success');
    } catch (error) {
      setNameLoading('error');
    }
  };

  const handleDailyChapter = async () => {
    setDailyLoading('loading');
    try {
      const data = await getDailyChapter();
      setDailyData(data);
      setDailyLoading('success');
    } catch (error) {
      setDailyLoading('error');
    }
  };

  // Renderers
  const renderHeader = () => (
    <header className="sticky top-0 z-40 bg-bread-dark/80 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-bread-gold to-yellow-600 rounded-lg flex items-center justify-center text-black shadow-lg shadow-yellow-500/20">
              <BookOpen size={24} />
            </div>
            <span className="text-2xl font-serif font-bold text-white tracking-tight">
              BIBLE<span className="text-bread-gold">BREAD</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {['read', 'names', 'devotional'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab 
                  ? 'border-bread-gold text-bread-gold' 
                  : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'read' ? 'Scripture Search' : tab === 'names' ? 'Name Meanings' : 'Daily Chapter'}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsDonationOpen(true)}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-bread-gold to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black px-6 py-2 rounded-full font-bold transition-all shadow-md hover:shadow-yellow-500/20 transform hover:-translate-y-0.5"
          >
            <Heart size={18} fill="black" />
            <span>Support at Will</span>
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bread-card border-b border-white/10 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['read', 'names', 'devotional'].map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab as any); setMobileMenuOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activeTab === tab ? 'bg-white/5 text-bread-gold' : 'text-gray-300'
                }`}
              >
                 {tab === 'read' ? 'Scripture Search' : tab === 'names' ? 'Name Meanings' : 'Daily Chapter'}
              </button>
            ))}
            <button
              onClick={() => { setIsDonationOpen(true); setMobileMenuOpen(false); }}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-bread-gold"
            >
              ❤️ Support at Will
            </button>
          </div>
        </div>
      )}
    </header>
  );

  const renderContent = () => {
    return (
      <main className="max-w-4xl mx-auto px-4 py-8 flex-grow flex flex-col">
        {/* Hero Verse */}
        <div className="mb-12 text-center space-y-4 animate-fade-in-up flex-shrink-0">
          <div className="inline-block p-1 px-3 bg-bread-gold/10 text-bread-gold rounded-full text-xs font-semibold tracking-wider uppercase border border-bread-gold/20">
            Meeting Bible
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">
            "Your words were found, and I <span className="text-bread-gold decoration-white/30 underline decoration-4 underline-offset-4">ate them</span>..."
          </h1>
          <p className="text-gray-400 italic font-serif text-lg max-w-2xl mx-auto">
            "...and your words became to me a joy and the delight of my heart." — Jeremiah 15:16
          </p>
        </div>

        {/* Tab Content */}
        <div className="bg-bread-card/60 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/50 border border-white/5 overflow-hidden min-h-[400px] flex-shrink-0 z-10 relative">
          
          {/* READ TAB */}
          {activeTab === 'read' && (
            <div className="p-6 md:p-8 space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Search the Scriptures</h2>
                <p className="text-gray-400">Read from Old & New Testaments in your preferred translation.</p>
              </div>

              <form onSubmit={handleScriptureSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Passage (e.g., John 3:16, Psalm 23)</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        placeholder="Enter book, chapter, verse..."
                        className="w-full pl-4 pr-10 py-3 rounded-xl bg-black/20 border border-white/10 text-white placeholder-gray-500 focus:ring-2 focus:ring-bread-gold focus:border-transparent outline-none transition-shadow"
                      />
                      <Search className="absolute right-3 top-3 text-gray-500" size={20} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Translation</label>
                    <div className="relative">
                      <select
                        value={translation}
                        onChange={(e) => setTranslation(e.target.value as BibleTranslation)}
                        className="w-full pl-4 pr-10 py-3 rounded-xl bg-black/20 border border-white/10 text-white focus:ring-2 focus:ring-bread-gold focus:border-transparent outline-none appearance-none"
                      >
                        {Object.values(BibleTranslation).map((t) => (
                          <option key={t} value={t} className="bg-gray-900">{t}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-3 text-gray-500 pointer-events-none" size={20} />
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={readLoading === 'loading'}
                  className="w-full bg-bread-gold hover:bg-yellow-500 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-yellow-900/20 disabled:opacity-50 flex justify-center items-center gap-2"
                >
                  {readLoading === 'loading' ? <span className="animate-spin">⏳</span> : <BookOpen size={20} />}
                  Read Word
                </button>
              </form>

              {readLoading === 'success' && scriptureData && (
                <div className="mt-8 animate-fade-in bg-black/20 p-6 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-baseline mb-4 border-b border-white/10 pb-2">
                    <h3 className="text-2xl font-serif font-bold text-bread-gold">{scriptureData.reference}</h3>
                    <span className="text-bread-gold font-bold text-xs bg-bread-gold/10 px-2 py-1 rounded border border-bread-gold/20">{scriptureData.translation}</span>
                  </div>
                  <div className="prose prose-lg prose-invert text-gray-200 font-serif leading-relaxed">
                    {scriptureData.text}
                  </div>
                  {scriptureData.commentary && (
                    <div className="mt-6 text-sm text-gray-400 italic border-l-4 border-gray-600 pl-4 py-1 bg-white/5 rounded-r-lg">
                      Context: {scriptureData.commentary}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* NAMES TAB */}
          {activeTab === 'names' && (
            <div className="p-6 md:p-8 space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Biblical Names</h2>
                <p className="text-gray-400">Discover the spiritual significance behind names.</p>
              </div>

              <form onSubmit={handleNameSearch} className="max-w-lg mx-auto relative">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter a name (e.g., David, Sarah)..."
                  className="w-full pl-6 pr-32 py-4 rounded-full bg-black/20 border-2 border-white/10 text-white placeholder-gray-500 focus:border-bread-gold focus:ring-0 outline-none shadow-inner text-lg"
                />
                <button
                  type="submit"
                  disabled={nameLoading === 'loading'}
                  className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-bread-gold to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black px-6 rounded-full font-bold transition-all"
                >
                  {nameLoading === 'loading' ? '...' : 'Reveal'}
                </button>
              </form>

              {nameLoading === 'success' && nameData && (
                <div className="mt-8 animate-fade-in bg-black/20 p-6 rounded-2xl border-l-4 border-bread-gold shadow-lg">
                  <h3 className="text-3xl font-serif font-bold text-bread-gold mb-2 capitalize">{nameData.name}</h3>
                  <div className="text-lg text-gray-200 mb-6 leading-relaxed">
                    {nameData.meaning}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Scriptural References</h4>
                    <div className="flex flex-wrap gap-2">
                      {nameData.scripturalReferences.map((ref, i) => (
                        <span key={i} className="bg-white/10 text-bread-gold px-3 py-1 rounded-full text-sm font-medium border border-white/5">
                          {ref}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* DEVOTIONAL TAB */}
          {activeTab === 'devotional' && (
            <div className="p-6 md:p-8 text-center">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Daily Bread</h2>
                <p className="text-gray-400">A random chapter to feed your spirit today.</p>
              </div>

              {dailyLoading === 'loading' ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-12 h-12 border-4 border-white/10 border-t-bread-gold rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-400">Preparing your table...</p>
                </div>
              ) : dailyData ? (
                <div className="animate-fade-in max-w-2xl mx-auto">
                   <div className="bg-gradient-to-br from-bread-gold/5 to-black/40 p-8 rounded-3xl border border-bread-gold/20 relative overflow-hidden">
                      <Sparkles className="absolute top-4 right-4 text-bread-gold/50" />
                      <h3 className="text-3xl font-serif font-bold text-white mb-1">{dailyData.book} {dailyData.chapter}</h3>
                      <p className="text-xs text-bread-gold font-bold uppercase tracking-widest mb-6">Chapter of the Day</p>
                      
                      <div className="text-left bg-black/30 p-6 rounded-xl border border-white/5 shadow-inner mb-6">
                        <p className="text-gray-200 leading-relaxed italic">
                          "{dailyData.keyVerses}"
                        </p>
                      </div>

                      <div className="text-left">
                        <h4 className="font-bold text-gray-300 mb-2">Summary</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {dailyData.summary}
                        </p>
                      </div>

                      <div className="mt-8">
                        <button 
                          onClick={handleDailyChapter}
                          className="text-bread-gold hover:text-yellow-400 text-sm font-medium underline decoration-2 underline-offset-4"
                        >
                          Receive another portion
                        </button>
                      </div>
                   </div>
                </div>
              ) : (
                <button 
                  onClick={handleDailyChapter}
                  className="bg-bread-gold text-black px-8 py-3 rounded-xl font-bold hover:bg-yellow-500 transition-colors"
                >
                  Load Devotional
                </button>
              )}
            </div>
          )}

        </div>
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-bread-dark bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-bread-dark to-black font-sans selection:bg-bread-gold selection:text-black flex flex-col">
      {renderHeader()}
      {renderContent()}
      
      {/* Testimony Section (Replaces text) */}
      <TestimonySection />
      
      {/* Footer / Floating Donation on Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-bread-card/90 backdrop-blur border-t border-white/10 md:hidden z-30 flex justify-center">
         <button
            onClick={() => setIsDonationOpen(true)}
            className="w-full bg-bread-gold text-black py-3 rounded-xl font-bold shadow-lg shadow-yellow-900/20 flex items-center justify-center gap-2"
          >
            <Heart size={20} fill="black" />
            Support at Will
          </button>
      </div>

      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
    </div>
  );
};

export default App;