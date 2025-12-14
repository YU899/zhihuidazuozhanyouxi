import React, { useState, useEffect } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface MentalRotationGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

const LShape = ({ rotate = 0, mirror = false, color="#009688" }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ transform: `rotate(${rotate}deg) scaleX(${mirror ? -1 : 1})` }}>
     <path d="M20 20 L50 20 L50 60 L80 60 L80 90 L20 90 Z" fill={color} stroke="black" strokeWidth="4" />
     <path d="M20 20 L50 20" stroke="white" strokeWidth="2" opacity="0.5" />
  </svg>
);

const TShape = ({ rotate = 0, mirror = false, color="#FF5722" }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ transform: `rotate(${rotate}deg) scaleX(${mirror ? -1 : 1})` }}>
     <path d="M10 20 L90 20 L90 50 L65 50 L65 90 L35 90 L35 50 L10 50 Z" fill={color} stroke="black" strokeWidth="4" />
  </svg>
);

const ZShape = ({ rotate = 0, mirror = false, color="#3F51B5" }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ transform: `rotate(${rotate}deg) scaleX(${mirror ? -1 : 1})` }}>
     <path d="M10 20 L60 20 L60 50 L90 50 L90 80 L40 80 L40 50 L10 50 Z" fill={color} stroke="black" strokeWidth="4" />
  </svg>
);

const SHAPES = [LShape, TShape, ZShape];

const MentalRotationGame: React.FC<MentalRotationGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [targetShapeIdx, setTargetShapeIdx] = useState(0);
  const [options, setOptions] = useState<{rotation: number, mirror: boolean, isCorrect: boolean}[]>([]);
  
  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const generateRound = () => {
     const shapeIdx = Math.floor(Math.random() * SHAPES.length);
     setTargetShapeIdx(shapeIdx);

     const correctRot = Math.floor(Math.random() * 3 + 1) * 90; 
     const wrongRot = Math.floor(Math.random() * 4) * 90;

     const newOptions = [
        { rotation: correctRot, mirror: false, isCorrect: true },
        { rotation: wrongRot, mirror: true, isCorrect: false }
     ];
     setOptions(newOptions.sort(() => Math.random() - 0.5));
  };

  useEffect(() => {
     generateRound();
     if (isTutorial) {
        setShowHint(true);
        setHintText(<>左/上是原图。<br/>右/下哪个是它<span className="font-bold text-teal-400">旋转后</span>的样子？</>);
     }
  }, [isTutorial]);

  const handleHintConfirm = () => {
      setShowHint(false);
  };

  const handleOptionClick = (isCorrect: boolean) => {
     if (showHint) return;

     if (isCorrect) {
        onScoreUpdate(10);
        onCorrect();
        if (isTutorial && onTutorialPass) onTutorialPass();
        else generateRound();
     } else {
        onScoreUpdate(-5);
        onWrong();
     }
  };

  const CurrentShape = SHAPES[targetShapeIdx];

  return (
    <div className="flex flex-col items-center justify-start md:justify-center h-full w-full px-4 py-4 overflow-y-auto relative">
      
      {isTutorial && showHint && (
         <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {/* Main Container: Stack on mobile, Row on Desktop */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl gap-4 md:gap-8 flex-1 min-h-0 mt-12 md:mt-0 z-0">
         
         {/* Target */}
         <div className="flex-none bg-white p-4 md:p-8 rounded-3xl shadow-xl border-4 border-gray-200 flex flex-col items-center w-full md:w-auto">
            <span className="text-gray-400 font-bold mb-2 tracking-widest uppercase text-xs md:text-sm">目标物体</span>
            <div className="w-32 h-32 md:w-48 md:h-48">
               <CurrentShape rotate={0} mirror={false} />
            </div>
         </div>

         {/* Divider */}
         <div className="flex md:flex-col items-center text-gray-400 gap-2">
            <div className="w-10 h-1 md:h-20 md:w-1 bg-gray-300 rounded-full"></div>
            <span className="font-bold text-2xl">?</span>
            <div className="w-10 h-1 md:h-20 md:w-1 bg-gray-300 rounded-full"></div>
         </div>

         {/* Options */}
         <div className="flex-1 flex flex-row md:flex-col gap-4 w-full justify-center">
            {options.map((opt, i) => (
               <button 
                  key={i}
                  onClick={() => handleOptionClick(opt.isCorrect)}
                  className="bg-white p-2 md:p-4 rounded-2xl shadow-lg active:shadow-sm hover:border-teal-400 border-4 border-transparent transition-all flex items-center justify-center flex-1 md:flex-none aspect-square md:aspect-auto"
               >
                  <div className="w-20 h-20 md:w-32 md:h-32 pointer-events-none">
                     <CurrentShape rotate={opt.rotation} mirror={opt.mirror} />
                  </div>
               </button>
            ))}
         </div>
      </div>
    </div>
  );
};

export default MentalRotationGame;