import { motion } from 'motion/react';
import { Tag } from '../types';
import { Trophy, SlidersHorizontal, Loader2 } from 'lucide-react';

interface HomeProps {
  key?: string;
  onGenerate: () => void;
  isAiLoading: boolean;
  onViewProfile: () => void;
  activeFilters: Tag[];
  matchingCount: number;
  onToggleFilter: (tag: Tag) => void;
  onClearFilters: () => void;
}

const FILTER_ROW_1: Tag[] = ['Quick', 'Outdoors', 'Indoors'];
const FILTER_ROW_2: Tag[] = ['Cheap/free', 'Food', 'Social', 'Creative'];
const FILTER_ROW_3: Tag[] = ['Chaotic'];

export function Home({
  onGenerate,
  isAiLoading,
  onViewProfile,
  activeFilters,
  onToggleFilter,
}: HomeProps) {
  const handleClick = () => {
    if (!isAiLoading) {
      onGenerate();
    }
  };

  const renderTagButton = (tag: Tag) => {
    const isSelected = activeFilters.includes(tag);
    return (
      <button
        key={tag}
        id={`filter-${tag.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
        onClick={() => onToggleFilter(tag)}
        className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-200 cursor-pointer ${
          isSelected
            ? 'bg-[#5D0E7D] text-white border border-[#A825C9] shadow-lg shadow-purple-950/40'
            : 'bg-[#1D0C33] text-[#C4B6DB] border border-[#3A1B5E] hover:border-white/20 hover:text-white'
        }`}
      >
        {tag}
      </button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-between min-h-screen p-6 max-w-md mx-auto relative select-none"
    >
      {/* Top Bar with Trophy Icon */}
      <div className="w-full flex justify-end pt-2 pr-1">
        <button
          id="profile-trophy-btn"
          onClick={onViewProfile}
          className="w-12 h-12 rounded-full bg-[#200D38]/80 border border-white/10 hover:bg-[#2B134A] flex items-center justify-center text-white/90 hover:text-white transition-colors backdrop-blur-md shadow-lg cursor-pointer"
          aria-label="Trophy Profile"
          title="Profile and Achievements"
        >
          <Trophy className="w-5 h-5 stroke-[2]" />
        </button>
      </div>

      {/* Center Content: Title + Big Glowing Orb */}
      <div className="flex-1 flex flex-col items-center justify-center w-full space-y-12 my-auto py-4">
        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-6xl sm:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A29] via-[#FF4F7E] to-[#C73BFF] uppercase">
            BORED?
          </h1>
          <p className="text-xl sm:text-2xl text-[#C4B6DB]/80 font-medium tracking-wide">
            Let's fix that.
          </p>
        </div>

        {/* Big Glowing Circular Button */}
        <motion.button
          id="main-adventure-orb-btn"
          whileHover={{ scale: isAiLoading ? 1 : 1.03 }}
          whileTap={{ scale: isAiLoading ? 1 : 0.97 }}
          disabled={isAiLoading}
          onClick={handleClick}
          className="relative group w-[280px] h-[280px] sm:w-[300px] sm:h-[300px] rounded-full p-[6px] transition-transform flex items-center justify-center cursor-pointer disabled:opacity-85"
          style={{
            background: 'linear-gradient(135deg, #FF833E 0%, #FF4F7E 50%, #C73BFF 100%)',
            boxShadow: '0 0 70px 10px rgba(199, 59, 255, 0.28), 0 0 30px 2px rgba(255, 115, 56, 0.2)',
          }}
        >
          {/* Inner dark circle */}
          <div className="relative w-full h-full rounded-full bg-[#120324] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
            {/* Subtle background glow inside circle */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#C73BFF]/10 to-transparent pointer-events-none" />

            {isAiLoading ? (
              <div className="flex flex-col items-center justify-center space-y-3 relative z-10">
                <Loader2 className="w-12 h-12 text-[#FF833E] animate-spin" />
                <span className="text-xl font-bold text-white tracking-wide">
                  Summoning AI...
                </span>
                <span className="text-xs text-[#C4B6DB]/70">
                  Crafting fresh quest
                </span>
              </div>
            ) : (
              <>
                {/* 4-pointed Star Sparkle Icon with accompanying dots */}
                <div className="mb-4 relative z-10">
                  <svg
                    className="w-14 h-14 text-[#FFA424]"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Primary 4-pointed star */}
                    <path
                      d="M24 6C24 15.5 15.5 24 6 24C15.5 24 24 32.5 24 42C24 32.5 32.5 24 42 24C32.5 24 24 15.5 24 6Z"
                      stroke="#FFA424"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Small accent sparkle top right */}
                    <path
                      d="M37 9V15M34 12H40"
                      stroke="#FFA424"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Tiny accent dot bottom left */}
                    <circle cx="11" cy="36" r="2.5" fill="#FFA424" />
                  </svg>
                </div>

                {/* Adventure Button Text */}
                <span className="text-3xl font-extrabold text-white leading-tight tracking-normal relative z-10">
                  Give Me An
                  <br />
                  Adventure
                </span>
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Filters Section */}
      <div className="w-full space-y-3 pb-8 pt-2">
        {/* Header: Sliders Icon + FILTERS */}
        <div className="flex items-center justify-center gap-2 text-[#C4B6DB]/70 text-xs font-bold tracking-widest uppercase">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#C4B6DB]/70 stroke-[2.5]" />
          <span>FILTERS</span>
        </div>

        {/* Filter Pills Grid */}
        <div className="flex flex-col items-center gap-2.5 w-full">
          {/* Row 1 */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {FILTER_ROW_1.map(renderTagButton)}
          </div>

          {/* Row 2 */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {FILTER_ROW_2.map(renderTagButton)}
          </div>

          {/* Row 3 */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {FILTER_ROW_3.map(renderTagButton)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
