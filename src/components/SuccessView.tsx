import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SuccessViewProps {
  key?: string;
  xpEarned: number;
  newStreak: number;
  onContinue: () => void;
}

export function SuccessView({ xpEarned, newStreak, onContinue }: SuccessViewProps) {
  useEffect(() => {
    // Initial high-energy center burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF7A29', '#FF4F7E', '#C73BFF', '#FFA424', '#5D0E7D', '#FFD166'],
      ticks: 250,
      gravity: 1.1,
      scalar: 1.1,
    });

    // Left cannon burst
    const timer1 = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.7 },
        colors: ['#FF7A29', '#FF4F7E', '#C73BFF', '#FFA424'],
        ticks: 200,
      });
    }, 200);

    // Right cannon burst
    const timer2 = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.7 },
        colors: ['#FF7A29', '#FF4F7E', '#C73BFF', '#FFA424'],
        ticks: 200,
      });
    }, 400);

    // Star sparkle shower
    const timer3 = setTimeout(() => {
      confetti({
        particleCount: 35,
        spread: 100,
        origin: { y: 0.4 },
        shapes: ['star', 'circle'],
        colors: ['#FFA424', '#FFD166', '#FFFFFF', '#C73BFF'],
        scalar: 1.2,
        ticks: 200,
      });
    }, 650);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const triggerBonusConfetti = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#FF7A29', '#FF4F7E', '#C73BFF', '#FFA424'],
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center select-none"
    >
      <div className="w-full max-w-md mx-auto space-y-10">
        <div className="space-y-6">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            onClick={triggerBonusConfetti}
            className="w-32 h-32 mx-auto rounded-full flex items-center justify-center cursor-pointer relative group"
            style={{
              background: 'linear-gradient(135deg, #FF7A29 0%, #FF4F7E 50%, #C73BFF 100%)',
              boxShadow: '0 0 50px 8px rgba(199, 59, 255, 0.35)',
            }}
          >
            <Trophy className="w-16 h-16 text-white drop-shadow-md group-hover:scale-110 transition-transform" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute -top-1 -right-1 text-[#FFA424]"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
          </motion.div>

          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              You actually did it 👏
            </h2>
            <p className="text-lg sm:text-xl text-[#C4B6DB]/90 font-medium">
              Way to cure that boredom!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1D0C33] rounded-2xl p-6 border border-[#3A1B5E] flex flex-col justify-center items-center shadow-lg shadow-purple-950/20">
            <div className="text-[10px] text-[#C4B6DB]/60 uppercase font-bold mb-1 tracking-widest">XP Earned</div>
            <div className="text-4xl font-black text-[#C73BFF]">+{xpEarned}</div>
          </div>
          <div className="bg-[#1D0C33] rounded-2xl p-6 border border-[#3A1B5E] flex flex-col justify-center items-center shadow-lg shadow-purple-950/20">
            <div className="text-[10px] text-[#C4B6DB]/60 uppercase font-bold mb-1 tracking-widest">Day Streak</div>
            <div className="text-4xl font-black text-[#FF7A29] flex items-center gap-1">
              <span>{newStreak}</span>
              <span className="text-3xl">🔥</span>
            </div>
          </div>
        </div>

        <motion.button
          id="success-continue-btn"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onContinue}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#FF7A29] to-[#FF4F7E] text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-orange-600/30 flex items-center justify-center gap-3 cursor-pointer"
        >
          Keep Going
          <ArrowRight className="w-6 h-6" />
        </motion.button>
      </div>
    </motion.div>
  );
}
