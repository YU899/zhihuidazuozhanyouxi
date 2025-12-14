import React, { useState, useEffect } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface VisualSearchGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

// Simple SVGs for items (Unchanged)
const Apple = ({ className="" }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <circle cx="50" cy="55" r="35" fill="#F44336" stroke="black" strokeWidth="3" />
    <path d="M50 20 Q60 10 70 20" fill="none" stroke="#2E7D32" strokeWidth="4" />
    <path d="M50 20 L50 30" stroke="#3E2723" strokeWidth="4" />
    <circle cx="35" cy="45" r="5" fill="white" opacity="0.5" />
  </svg>
);
const Banana = ({ className="" }) => (
  <svg viewBox="0 0 100 100" className={className}>
     <path d="M20 70 Q50 90 80 40" fill="none" stroke="#FDD835" strokeWidth="20" strokeLinecap="round" />
     <path d="M20 70 Q50 90 80 40" fill="none" stroke="black" strokeWidth="2" opacity="0.2" />
  </svg>
);
const Milk = ({ className="" }) => (
  <svg viewBox="0 0 100 100" className={className}>
     <rect x="30" y="30" width="40" height="60" fill="#E3F2FD" stroke="black" strokeWidth="3" />
     <polygon points="30,30 50,10 70,30" fill="#E3F2FD" stroke="black" strokeWidth="3" />
     <text x="50" y="70" fontSize="20" textAnchor="middle" fill="#1565C0" fontWeight="bold">MILK</text>
  </svg>
);
const Bread = ({ className="" }) => (
  <svg viewBox="0 0 100 100" className={className}>
     <path d="M20 60 Q20 20 50 20 Q80 20 80 60 L80 80 L20 80 Z" fill="#D7CCC8" stroke="#5D4037" strokeWidth="3" />
     <path d="M30 40 Q40 30 50 40" fill="none" stroke="#5D4037" strokeWidth="2" />
     <path d="M50 40 Q60 30 70 40" fill="none" stroke="#5D4037" strokeWidth="2" />
  </svg>
);
const Water = ({ className="" }) => (
  <svg viewBox="0 0 100 100" className={className}>
     <rect x="35" y="30" width="30" height="60" rx="5" fill="#B3E5FC" stroke="#0277BD" strokeWidth="3" />
     <rect x="40" y="20" width="20" height="10" fill="#0277BD" />
  </svg>
);

const ITEMS = [
  { id: 'apple', name: '红苹果', component: Apple },
  { id: 'banana', name: '香蕉', component: Banana },
  { id: 'milk', name: '牛奶', component: Milk },
  { id: 'bread', name: '面包', component: Bread },
  { id: 'water', name: '矿泉水', component: Water },
];

const VisualSearchGame: React.FC<VisualSearchGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [gridItems, setGridItems] = useState<{id: string, itemId: string}[]>([]);
  const [targetItem, setTargetItem] = useState(ITEMS[0]);
  const [level, setLevel] = useState(0);

  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  // Generate Grid
  const generateLevel = () => {
    // Difficulty logic
    const gridSize = difficulty === GameDifficulty.HARD ? 12 : (isTutorial ? 4 : 9);
    
    // Pick random target
    const target = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    setTargetItem(target);

    // Generate items array with exactly 1 target
    const items = [];
    items.push({ id: 'target', itemId: target.id });
    
    for (let i = 1; i < gridSize; i++) {
      let distractor = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      while(distractor.id === target.id) {
        distractor = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      }
      items.push({ id: `distractor-${i}`, itemId: distractor.id });
    }

    setGridItems(items.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
     generateLevel();
     if (isTutorial) {
        setShowHint(true);
        // We defer displaying the name in hint until targetItem is set, but since generateLevel runs first, it's fine.
        // However, we need to update the hint text inside the effect to capture the new targetItem name?
        // Actually generateLevel sets state, so we might miss it in this render cycle.
        // Better: separate effect for tutorial hint text updates.
     }
  }, [level, isTutorial]);

  // Update hint text when target item changes in tutorial mode
  useEffect(() => {
      if (isTutorial && targetItem) {
          setHintText(<>请在货架上找到：<span className="text-red-400 font-bold">{targetItem.name}</span></>);
      }
  }, [isTutorial, targetItem]);

  const handleHintConfirm = () => {
      setShowHint(false);
  };

  const handleItemClick = (item: {id: string, itemId: string}) => {
    if (showHint) return;

    if (item.itemId === targetItem.id) {
      onScoreUpdate(10);
      onCorrect();
      if (isTutorial) {
        if (onTutorialPass) onTutorialPass();
      } else {
        setTimeout(() => setLevel(prev => prev + 1), 300);
      }
    } else {
      onScoreUpdate(-5);
      onWrong();
    }
  };

  return (
    <div className="flex flex-col items-center h-full w-full py-4 relative">
      
      {isTutorial && showHint && (
         <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {/* Target Display - Always show so user sees what to look for */}
      <div className="flex-none bg-white px-6 py-2 rounded-full shadow-md border-b-4 border-gray-200 mb-4 flex items-center gap-3 z-10">
         <span className="text-gray-500 font-bold text-sm md:text-lg">请寻找:</span>
         <div className="w-8 h-8 md:w-10 md:h-10">{<targetItem.component className="w-full h-full" />}</div>
         <span className="text-xl md:text-2xl font-black text-[#333]">{targetItem.name}</span>
      </div>

      {/* Shelf Grid - Always show */}
      <div className="flex-1 w-full max-w-2xl px-4 flex items-center justify-center min-h-0 z-0">
         <div className={`
             grid gap-2 md:gap-4 p-4 bg-[#D7CCC8] rounded-2xl shadow-inner border-4 border-[#8D6E63] w-auto max-h-full overflow-y-auto
             ${isTutorial ? 'grid-cols-2' : (difficulty === GameDifficulty.HARD ? 'grid-cols-3 md:grid-cols-4' : 'grid-cols-3')}
         `}>
            {gridItems.map((item, index) => {
              const ItemComp = ITEMS.find(i => i.id === item.itemId)?.component || Apple;
              return (
                <button 
                  key={index}
                  onClick={() => handleItemClick(item)}
                  className="bg-white rounded-xl shadow-md p-2 flex items-center justify-center transform transition-transform active:scale-90 hover:scale-105 aspect-square w-16 h-16 md:w-24 md:h-24"
                >
                   <ItemComp className="w-full h-full" />
                </button>
              );
            })}
         </div>
      </div>
    </div>
  );
};

export default VisualSearchGame;