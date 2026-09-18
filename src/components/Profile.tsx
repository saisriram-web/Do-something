import { motion } from 'motion/react';
import { UserProfile } from '../types';
import { ArrowLeft, Flame, Trophy, Star, History } from 'lucide-react';

interface ProfileProps {
  key?: string;
  profile: UserProfile;
  onBack: () => void;
}

export function Profile({ profile, onBack }: ProfileProps) {
  const { stats, history } = profile;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col min-h-screen p-6 max-w-lg mx-auto w-full"
    >
      <div className="flex items-center gap-4 mb-8">
        <button 
          id="profile-back-btn"
          onClick={onBack}
          className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Back to Adventures"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-3xl font-black text-white">Your Stats</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white/5 rounded-3xl p-6 border border-white/10 flex flex-col items-center justify-center text-center">
          <Trophy className="w-8 h-8 text-fuchsia-400 mb-3" />
          <div className="text-3xl font-black text-white mb-1">{stats.completedCount}</div>
          <div className="text-xs font-bold text-white/40 uppercase tracking-widest">Completed</div>
        </div>
        
        <div className="bg-white/5 rounded-3xl p-6 border border-white/10 flex flex-col items-center justify-center text-center">
          <Flame className="w-8 h-8 text-orange-400 mb-3" />
          <div className="text-3xl font-black text-white mb-1">{stats.currentStreak}</div>
          <div className="text-xs font-bold text-white/40 uppercase tracking-widest">Streak</div>
        </div>
        
        <div className="col-span-2 bg-gradient-to-r from-orange-500/20 to-fuchsia-600/20 rounded-3xl p-6 border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
              <Star className="w-8 h-8 text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{stats.totalXp}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Total XP</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-white/40">Level</div>
            <div className="text-2xl font-black text-white">{Math.floor(stats.totalXp / 100) + 1}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        <div className="flex items-center gap-2 text-white/80 mb-2">
          <History className="w-5 h-5" />
          <h2 className="text-lg font-bold">Recent Adventures</h2>
        </div>
        
        {history.length === 0 ? (
          <div className="text-center p-8 bg-white/5 rounded-3xl border border-white/10 border-dashed">
            <p className="text-white/50 font-medium">No adventures completed yet. Time to do something!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.slice(0, 10).map((record) => (
              <div 
                key={`${record.adventureId}-${record.completedAt}`}
                className="bg-white/5 rounded-2xl p-4 border border-white/5 flex items-center gap-4"
              >
                <div className="text-3xl">{record.adventure.emoji}</div>
                <div className="flex-1">
                  <h3 className="text-white font-bold">{record.adventure.title}</h3>
                  <p className="text-sm text-white/60">
                    {new Date(record.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div className="text-fuchsia-400 font-bold text-sm">+50 XP</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
