import { motion } from 'motion/react';
import { Adventure, Tag } from '../types';
import { Clock, Banknote, Signal, CheckCircle2, RefreshCw, ArrowLeft, Sparkles, Wand2, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdventureRevealProps {
  key?: string;
  adventure: Adventure;
  activeFilters?: Tag[];
  isAiLoading?: boolean;
  onComplete: () => void;
  onReroll: () => void;
  onBack?: () => void;
}

export function AdventureReveal({
  adventure,
  activeFilters = [],
  isAiLoading = false,
  onComplete,
  onReroll,
  onBack,
}: AdventureRevealProps) {
  const handleComplete = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#f97316', '#e11d48', '#ffffff'],
    });
    onComplete();
  };

  const difficultyColor = 
    adventure.difficulty === 'Easy' ? 'text-green-400 bg-green-400/10 border-green-500/30' :
    adventure.difficulty === 'Medium' ? 'text-amber-400 bg-amber-400/10 border-amber-500/30' :
    'text-rose-400 bg-rose-400/10 border-rose-500/30';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex flex-col items-center justify-center min-h-screen p-6"
    >
      <div className="w-full max-w-md mx-auto space-y-6">
        {onBack && (
          <div className="flex items-center justify-between px-1 relative z-20">
            <button
              id="back-to-home-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBack();
              }}
              disabled={isAiLoading}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white transition-all bg-white/10 hover:bg-white/20 active:scale-95 px-4 py-2.5 rounded-full border border-white/15 cursor-pointer shadow-md backdrop-blur-md"
              aria-label="Back to Filters"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Back / Filters</span>
            </button>
            {activeFilters.length > 0 && (
              <span className="text-xs text-orange-400/90 font-medium flex items-center gap-1.5 bg-[#200D38]/80 px-3 py-1.5 rounded-full border border-orange-500/20 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                Filtered: {activeFilters.join(', ')}
              </span>
            )}
          </div>
        )}

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-fuchsia-600 rounded-[2.5rem] blur opacity-30 group-hover:opacity-60 transition duration-1000 pointer-events-none -z-10"></div>
          
          {/* Adventure Card */}
          <motion.div 
            initial={{ rotateY: 90, scale: 0.8, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.1 }}
            className="bg-[#1A0B2E] border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden transform-gpu"
          >
          {/* AI Generated Banner / Badge */}
          {adventure.isAiGenerated && (
            <div className="absolute top-4 left-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500/20 to-fuchsia-500/20 border border-fuchsia-500/40 text-[11px] font-bold text-fuchsia-300 shadow-sm">
              <Wand2 className="w-3 h-3 text-orange-400 animate-pulse" />
              <span>AI Custom Quest</span>
            </div>
          )}

          <div className="absolute top-0 right-0 p-6 opacity-20 text-8xl pointer-events-none transform rotate-12">
            {adventure.emoji}
          </div>
          
          <div className="relative z-10 space-y-6 pt-2">
            <div className="flex items-center justify-between">
              <div className="text-6xl">{adventure.emoji}</div>
              
              {/* Tag Badges */}
              <div className="flex flex-wrap justify-end gap-1.5 max-w-[60%]">
                {adventure.tags.map(tag => {
                  const isMatched = activeFilters.includes(tag);
                  return (
                    <span
                      key={tag}
                      className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border transition-all ${
                        isMatched
                          ? 'bg-fuchsia-500/30 text-fuchsia-200 border-fuchsia-400/60 shadow-sm shadow-fuchsia-500/20'
                          : 'bg-white/5 text-white/50 border-white/10'
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
            
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-white leading-tight">
                {adventure.title}
              </h2>
              {adventure.customPrompt && (
                <div className="text-xs text-orange-300/80 font-medium italic">
                  Inspired by vibe: "{adventure.customPrompt}"
                </div>
              )}
            </div>
            
            <p className="text-xl text-white/90 font-medium leading-relaxed">
              {adventure.description}
            </p>
            
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-2xl flex items-center gap-3 border border-white/5">
                  <Signal className={`w-5 h-5 ${difficultyColor.split(' ')[0]}`} />
                  <div>
                    <div className="text-[10px] text-white/30 uppercase font-bold">Difficulty</div>
                    <div className="text-sm font-semibold text-white/90">{adventure.difficulty}</div>
                  </div>
                </div>
                
                <div className="bg-white/5 p-3 rounded-2xl flex items-center gap-3 border border-white/5">
                  <Clock className="w-5 h-5 text-fuchsia-400" />
                  <div>
                    <div className="text-[10px] text-white/30 uppercase font-bold">Time</div>
                    <div className="text-sm font-semibold text-white/90">{adventure.time}</div>
                  </div>
                </div>
              </div>
              
              {adventure.budget && (
                <div className="bg-white/5 p-3 rounded-2xl flex items-center gap-3 border border-white/5">
                  <Banknote className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-[10px] text-white/30 uppercase font-bold">Budget</div>
                    <div className="text-sm font-semibold text-white/90">{adventure.budget}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-4 relative z-10">
          <motion.button
            id="complete-adventure-btn"
            whileHover={{ scale: isAiLoading ? 1 : 1.02 }}
            whileTap={{ scale: isAiLoading ? 1 : 0.98 }}
            disabled={isAiLoading}
            onClick={handleComplete}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#FF7A29] to-[#FF4F7E] text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-orange-600/30 flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
          >
            <CheckCircle2 className="w-6 h-6" />
            Completed!
          </motion.button>
          
          <motion.button
            id="reroll-adventure-btn"
            whileHover={{ scale: isAiLoading ? 1 : 1.02 }}
            whileTap={{ scale: isAiLoading ? 1 : 0.98 }}
            disabled={isAiLoading}
            onClick={onReroll}
            className="w-full py-4 rounded-2xl bg-[#1D0C33] border border-[#3A1B5E] hover:border-white/20 font-bold text-[#C4B6DB] hover:text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isAiLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-orange-400" />
                <span>Finding Next Quest...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-5 h-5" />
                <span>Not Feeling It (Next Match)</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

