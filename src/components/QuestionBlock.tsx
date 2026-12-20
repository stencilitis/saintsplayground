import { useState } from 'react';
import { FUN_FACTS } from '../data/portfolioData';

interface QuestionBlockProps {
  factIndex: number;
  onCollectCoin: (fact: string) => void;
}

export function QuestionBlock({ factIndex, onCollectCoin }: QuestionBlockProps) {
  const [hit, setHit] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const handleClick = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 260);
    if (!hit) {
      setHit(true);
    }
    const fact = FUN_FACTS[factIndex % FUN_FACTS.length];
    onCollectCoin(fact);
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Hit question block for a coin and fun fact"
      title="Hit for a coin & fun fact!"
      className={`w-12 h-12 sm:w-14 sm:h-14 font-pixel text-xl sm:text-2xl flex items-center justify-center pixel-btn select-none transition-transform ${
        bouncing ? '-translate-y-3' : ''
      } ${
        hit
          ? 'bg-[#8F563B] text-[#3D2C22]'
          : 'bg-[#FFD147] text-[#1A1A1A] hover:bg-[#ffe074]'
      }`}
    >
      {hit ? '★' : '?'}
    </button>
  );
}
