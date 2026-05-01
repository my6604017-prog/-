/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Shield, BookOpen, Star, Info, Loader2, RefreshCw } from 'lucide-react';
import { searchHealing, HealingInfo } from './services/geminiService.ts';

const CATEGORIES = [
  { id: 'headache', title: 'صداع الرأس', icon: <Info className="w-5 h-5" /> },
  { id: 'heart', title: 'ضيق الصدر', icon: <Heart className="w-5 h-5" /> },
  { id: 'anxiety', title: 'القلق والتوتر', icon: <Shield className="w-5 h-5" /> },
  { id: 'eye', title: 'العين والحسد', icon: <Star className="w-5 h-5" /> },
  { id: 'sleep', title: 'الأرق وعدم النوم', icon: <BookOpen className="w-5 h-5" /> },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<HealingInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string = searchTerm) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await searchHealing(query);
      if (data) {
        setResult(data);
      } else {
        setError('عذراً، لم نتمكن من العثور على نتائج دقيقة لهذا البحث.');
      }
    } catch (e) {
      setError('حدث خطأ أثناء البحث. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen islamic-pattern pb-12">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-brand-primary/10 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-brand-secondary">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-brand-primary tracking-tight">شفاء</h1>
          </div>
          <div className="text-xs font-medium uppercase tracking-widest text-brand-primary/50">
            العلاجات الإسلامية والمأثورة
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero & Search */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-brand-primary mb-4 leading-tight"
          >
            بماذا تشعر اليوم؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 mb-8 max-w-lg mx-auto"
          >
            ابحث عن العلاج من القرآن الكريم والسنة النبوية لكل ألم أو ضيق تشعر به.
          </motion.p>

          <div className="relative max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="مثال: صداع، قلق، ضيق في الصدر..."
                  className="w-full h-14 pr-12 pl-4 rounded-2xl border-2 border-brand-primary/10 bg-white focus:border-brand-primary focus:outline-none transition-all text-lg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-primary/40 w-6 h-6" />
              </div>
              <button
                onClick={() => handleSearch()}
                disabled={isLoading}
                className="h-14 px-8 bg-brand-primary text-brand-secondary rounded-2xl font-bold text-lg hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 flex items-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'بحث'}
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        {!result && !isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12"
          >
            {CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSearchTerm(cat.title);
                  handleSearch(cat.title);
                }}
                className="p-4 rounded-2xl bg-white border border-brand-primary/5 hover:border-brand-secondary hover:shadow-lg hover:-translate-y-1 transition-all text-center flex flex-col items-center gap-3 group"
              >
                <div className="w-12 h-12 rounded-full bg-brand-bg flex items-center justify-center text-brand-primary group-hover:bg-brand-secondary group-hover:text-white transition-colors">
                  {cat.icon}
                </div>
                <span className="font-bold text-brand-primary text-sm">{cat.title}</span>
              </button>
            ))}
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-20 text-brand-primary"
            >
              <RefreshCw className="w-12 h-12 animate-spin mb-4" />
              <p className="font-bold text-xl uppercase tracking-widest opacity-60">نبحث لك في الأثر...</p>
            </motion.div>
          ) : error ? (
            <motion.div 
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-8 rounded-3xl bg-red-50 border border-red-100 text-red-800 text-center"
            >
              <p>{error}</p>
            </motion.div>
          ) : result ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Main Info */}
              <div className="p-8 md:p-10 rounded-3xl bg-white shadow-xl shadow-brand-primary/5 border border-brand-primary/5 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-2 h-full bg-brand-secondary"></div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-3xl font-bold text-brand-primary italic">{result.title}</h3>
                  <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary">
                    <BookOpen className="w-6 h-6" />
                  </div>
                </div>
                
                <div className="mb-8 p-6 rounded-2xl bg-brand-bg border border-brand-primary/5">
                  <h4 className="text-sm uppercase tracking-widest text-brand-secondary font-bold mb-3">طريقة العلاج</h4>
                  <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-wrap">{result.method}</p>
                </div>

                <div className="space-y-6">
                  <h4 className="text-sm uppercase tracking-widest text-brand-secondary font-bold">الأدلة الشرعية</h4>
                  <div className="grid gap-4">
                    {result.evidence.map((ev, idx) => (
                      <div key={idx} className="p-6 rounded-2xl border border-dashed border-brand-primary/20 bg-brand-bg/50 relative overflow-hidden">
                        <div className="flex items-center gap-2 mb-3 text-brand-primary/60">
                           <span className="text-[10px] font-bold uppercase tracking-widest">{ev.source}</span>
                           <span className="w-1 h-1 rounded-full bg-brand-secondary"></span>
                           <span className="text-[10px] font-medium">{ev.reference}</span>
                        </div>
                        <p className="text-xl font-serif text-brand-primary leading-loose text-center italic">
                          " {ev.text} "
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-brand-primary/5">
                  <h4 className="text-sm uppercase tracking-widest text-brand-secondary font-bold mb-4">نصائح إضافية</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700 bg-brand-bg/30 p-3 rounded-xl border border-brand-primary/5">
                        <Star className="w-4 h-4 text-brand-secondary shrink-0 mt-1" />
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setResult(null);
                  setSearchTerm('');
                }}
                className="w-full p-4 rounded-2xl bg-brand-primary/5 text-brand-primary font-bold hover:bg-brand-primary/10 transition-all"
              >
                بحث عن وجع آخر
              </button>
            </motion.div>
          ) : (
            /* Empty State / Tips */
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-60"
            >
              <div className="p-6 rounded-2xl border border-brand-primary/10">
                <h5 className="font-bold mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  عن شـفاء
                </h5>
                <p className="text-sm leading-relaxed">
                  هذا التطبيق يهدف لتقريب الناس من الطب النبوي والعلاجات المأثورة. تذكر دائماً أن التداوي سنة نبويـة، ولا يغني عن مراجعة الأطباء المتخصصين.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-brand-primary/10">
                <h5 className="font-bold mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  أدب التداوي
                </h5>
                <p className="text-sm leading-relaxed">
                  اليقين في الشفاء هو نصف العلاج. توكل على الله وافعل بالأسباب، واجعل لسانك رطباً بذكر الله خلال رحلة تعافيك.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center border-t border-brand-primary/5">
        <p className="text-xs text-brand-primary/40 font-medium tracking-widest uppercase">
          وإن يمسسك الله بضر فلا كاشف له إلا هو
        </p>
      </footer>
    </div>
  );
}

