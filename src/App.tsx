import { useState, useMemo } from 'react';
import { AnimatePresence } from 'motion/react';
import { ADVENTURES } from './data';
import { Adventure, Tag, UserProfile } from './types';
import { usePersistedState } from './hooks/usePersistedState';
import { Home } from './components/Home';
import { AdventureReveal } from './components/AdventureReveal';
import { SuccessView } from './components/SuccessView';
import { Profile } from './components/Profile';
import { generateProceduralAdventure } from './questGenerator';

type AppState = 'HOME' | 'REVEAL' | 'SUCCESS' | 'PROFILE';

const INITIAL_PROFILE: UserProfile = {
  stats: {
    completedCount: 0,
    currentStreak: 0,
    totalXp: 0,
  },
  history: [],
  preferences: {
    activeFilters: [],
  }
};

export default function App() {
  const [appState, setAppState] = useState<AppState>('HOME');
  const [currentAdventure, setCurrentAdventure] = useState<Adventure | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [lastVibe, setLastVibe] = useState<string | undefined>(undefined);
  
  const [sessionSeenTitles, setSessionSeenTitles] = usePersistedState<string[]>('do-something-seen-titles', []);
  
  const [profile, setProfile] = usePersistedState<UserProfile>('do-something-profile', INITIAL_PROFILE);
  const [lastCompletedDate, setLastCompletedDate] = usePersistedState<string | null>('do-something-last-date', null);

  const activeFilters = profile.preferences?.activeFilters || [];

  const toggleFilter = (tag: Tag) => {
    setProfile(prev => {
      const current = prev.preferences?.activeFilters || [];
      let next: Tag[];
      if (current.includes(tag)) {
        next = current.filter(t => t !== tag);
      } else {
        // If selecting Indoors, auto-deselect Outdoors; if selecting Outdoors, auto-deselect Indoors
        if (tag === 'Indoors') {
          next = [...current.filter(t => t !== 'Outdoors'), tag];
        } else if (tag === 'Outdoors') {
          next = [...current.filter(t => t !== 'Indoors'), tag];
        } else {
          next = [...current, tag];
        }
      }
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          activeFilters: next,
        },
      };
    });
  };

  const clearFilters = () => {
    setProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        activeFilters: [],
      }
    }));
  };

  const matchingPool = useMemo(() => {
    // 1. Exclude mutually conflicting items
    const candidates = ADVENTURES.filter(adv => {
      if (activeFilters.includes('Indoors') && adv.tags.includes('Outdoors')) return false;
      if (activeFilters.includes('Outdoors') && adv.tags.includes('Indoors')) return false;
      return true;
    });

    if (activeFilters.length === 0) {
      return candidates.length > 0 ? candidates : ADVENTURES;
    }

    // 2. Check for exact matches where the adventure has ALL active filters
    const exactMatches = candidates.filter(adv =>
      activeFilters.every(filter => adv.tags.includes(filter))
    );

    if (exactMatches.length > 0) {
      return exactMatches;
    }

    // 3. If no exact match, find adventures with highest match score
    const scored = candidates.map(adv => {
      const matchCount = activeFilters.filter(f => adv.tags.includes(f)).length;
      return { adv, matchCount };
    }).filter(item => item.matchCount > 0);

    if (scored.length > 0) {
      const maxScore = Math.max(...scored.map(s => s.matchCount));
      return scored.filter(s => s.matchCount === maxScore).map(s => s.adv);
    }

    return candidates.length > 0 ? candidates : ADVENTURES;
  }, [activeFilters]);

  // Aggregate all seen adventure titles to guarantee non-repetition
  const getAllSeenTitles = () => {
    const historyTitles = profile.history
      .map(h => h.adventure?.title)
      .filter((t): t is string => Boolean(t));
    return Array.from(new Set([...sessionSeenTitles, ...historyTitles]));
  };

  const generateAiAdventure = async (customVibe?: string) => {
    setIsAiLoading(true);
    setLastVibe(customVibe);
    const allSeenTitles = getAllSeenTitles();

    try {
      const res = await fetch('/api/generate-adventure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filters: activeFilters,
          userVibe: customVibe,
          seenTitles: allSeenTitles,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      if (data?.adventure) {
        const newAdv: Adventure = {
          ...data.adventure,
          customPrompt: customVibe,
        };
        setCurrentAdventure(newAdv);
        setSessionSeenTitles(prev => Array.from(new Set([...prev, newAdv.title])));
        setAppState('REVEAL');
        return;
      }
      throw new Error('No adventure in response');
    } catch (err) {
      console.warn('AI generation fallback with non-repeating synthesis:', err);
      // Fallback safely to procedural synthesis engine guaranteeing completely fresh and unique quests
      const fallbackAdv = generateProceduralAdventure(activeFilters, allSeenTitles, customVibe);

      setCurrentAdventure(fallbackAdv);
      setSessionSeenTitles(prev => Array.from(new Set([...prev, fallbackAdv.title])));
      setAppState('REVEAL');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleReroll = () => {
    generateAiAdventure(lastVibe);
  };

  const completeAdventure = () => {
    if (!currentAdventure) return;

    const today = new Date().toDateString();
    
    setProfile(prev => {
      const isNewDay = lastCompletedDate !== today;
      let newStreak = prev.stats.currentStreak;
      
      if (isNewDay) {
        // Check if consecutive
        if (lastCompletedDate) {
          const lastDate = new Date(lastCompletedDate);
          const diffTime = Math.abs(new Date().getTime() - lastDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            newStreak += 1;
          } else {
            newStreak = 1;
          }
        } else {
          newStreak = 1;
        }
      }

      // Base XP is 50, modify based on difficulty
      const xp = currentAdventure.difficulty === 'Chaotic' ? 100 : currentAdventure.difficulty === 'Medium' ? 75 : 50;

      return {
        ...prev,
        stats: {
          ...prev.stats,
          completedCount: prev.stats.completedCount + 1,
          currentStreak: newStreak,
          totalXp: prev.stats.totalXp + xp,
        },
        history: [
          {
            adventureId: currentAdventure.id,
            completedAt: new Date().toISOString(),
            adventure: currentAdventure
          },
          ...prev.history
        ]
      };
    });

    if (lastCompletedDate !== today) {
      setLastCompletedDate(today);
    }
    
    setAppState('SUCCESS');
  };

  const getLatestXp = () => {
    if (!currentAdventure) return 50;
    return currentAdventure.difficulty === 'Chaotic' ? 100 : currentAdventure.difficulty === 'Medium' ? 75 : 50;
  };

  return (
    <div className="min-h-screen bg-[#0E021C] text-white font-sans selection:bg-[#FF7A29]/30 overflow-x-hidden relative flex flex-col justify-center">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Soft top-left dark coral/red glow */}
        <div className="absolute -top-24 -left-24 w-[350px] h-[350px] rounded-full bg-[#751122]/30 blur-[130px]" />
        {/* Bottom deep violet/plum glow */}
        <div className="absolute -bottom-24 -right-12 w-[400px] h-[400px] rounded-full bg-[#46095E]/40 blur-[140px]" />
        {/* Center subtle atmosphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#20053D]/30 blur-[160px]" />
      </div>

      <div className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          {appState === 'HOME' && (
            <Home 
              key="home"
              onGenerate={() => generateAiAdventure()}
              isAiLoading={isAiLoading}
              onViewProfile={() => setAppState('PROFILE')}
              activeFilters={activeFilters}
              matchingCount={matchingPool.length}
              onToggleFilter={toggleFilter}
              onClearFilters={clearFilters}
            />
          )}
          
          {appState === 'REVEAL' && currentAdventure && (
            <AdventureReveal
              key="reveal"
              adventure={currentAdventure}
              activeFilters={activeFilters}
              isAiLoading={isAiLoading}
              onComplete={completeAdventure}
              onReroll={handleReroll}
              onBack={() => setAppState('HOME')}
            />
          )}
          
          {appState === 'SUCCESS' && (
            <SuccessView
              key="success"
              xpEarned={getLatestXp()}
              newStreak={profile.stats.currentStreak}
              onContinue={() => setAppState('HOME')}
            />
          )}

          {appState === 'PROFILE' && (
            <Profile
              key="profile"
              profile={profile}
              onBack={() => setAppState('HOME')}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
