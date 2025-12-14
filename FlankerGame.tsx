import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import { GameDifficulty } from '../types';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import TutorialModal from '../components/TutorialModal';

interface FlankerGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

const Fish = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg 
    viewBox="0 0 100 60" 
    className={`w-12 h-8 md:w-20 md:h-12 transition-transform ${direction === 'left' ? 'scale-x-[-1]' : ''}`}
  >
     <path d="M10 30 Q30 5 60 10 Q90 15 95 30 Q90 45 60 50 Q30 55 10 30" fill="#FF9800" stroke="#E65100" strokeWidth="2" />
     <path d="M10 30 L0 10 L0 50 Z" fill="#FF9800" stroke="#E65100" strokeWidth="2" />
     <circle cx="80" cy="20" r="3" fill="black" />
     <path d="M60 10 Q50 30 60 50" fill="none" stroke="#EF6C00" strokeWidth="2" opacity="0.5" />
  </svg>
);

const FlankerGame: React.FC<FlankerGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [centerDir, setCenterDir] = useState<'left'|'right'>('right');
  const [flankerDir, setFlankerDir] = useState<'left'|'right'>('right');
  const [tutorialStep, setTutorialStep] = useState(0);

  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const generateRound = () => {
     if (isTutorial) return;
     const newCenter = Math.random() > 0.5 ? 'right' : 'left';
     const isIncongruent = Math.random() > (difficulty === GameDifficulty.HARD ? 0.3 : 0.5); 
     const newFlanker = isIncongruent ? (newCenter === 'left' ? 'right' : 'left') : newCenter;
     
     setCenterDir(newCenter);
     setFlankerDir(newFlanker);
  };

  useEffect(() => {
    if (!isTutorial) {
       generateRound();
    } else {
       setShowHint(true);
       if (tutorialStep === 0) {
          setHintText(<>所有鱼都向右游。<br/>只看<span className="font-bold text-indigo-400 text-lg">中间那条鱼</span>，它向哪边？<br/>点击“向右”。</>);
          setCenterDir('right'); setFlankerDir('right'); 
       } else if (tutorialStep === 1) {
          setHintText(<>现在旁边鱼向右，中间鱼向左。<br/>别被干扰！只看<span className="font-bold text-indigo-400 text-lg">中间那条</span>。<br/>点击“向左”。</>);
          setCenterDir('left'); setFlankerDir('right');
       } 
    }
  }, [isTutorial, tutorialStep]);

  const handleHintConfirm = () => {
      setShowHint(false);
  };

  const handleInput = (dir: 'left' | 'right') => {
    if (showHint) return;

    if (dir === centerDir) {
       onScoreUpdate(10);
       onCorrect();
       if (isTutorial) {
          if (tutorialStep === 0) setTutorialStep(1);
          else if (onTutorialPass) onTutorialPass();
       } else {
          generateRound();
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

      {!isTutorial && (
         <div className="flex-none bg-black/20 text-white px-4 py-2 rounded-full font-bold text-lg backdrop-blur-sm shadow-md mb-4 z-10">
            只看中间，无视两边
         </div>
      )}

      {/* Main Fish Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 z-0">
         {/* Always Visible */}
         <div className="flex items-center gap-1 md:gap-4 bg-[#E8EAF6] p-4 md:p-12 rounded-full shadow-inner border-4 border-white/50 max-w-full overflow-hidden animate-fade-in-up">
            {[0, 1, 2, 3, 4].map(i => {
               const isCenter = i === 2;
               const dir = isCenter ? centerDir : flankerDir;
               return (
                  <div key={i} className={`transition-all duration-300 ${isCenter ? 'scale-125 z-10 drop-shadow-xl' : 'opacity-60 grayscale-[50%] scale-90'}`}>
                     <Fish direction={dir} />
                     {isCenter && <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-500 rounded-full mx-auto mt-1 md:mt-2 animate-pulse"></div>}
                  </div>
               );
            })}
         </div>
      </div>

      <div className="flex-none flex gap-4 md:gap-8 w-full max-w-xl px-4 pb-4 z-10">
         <Button 
            variant="primary" 
            fullWidth 
            onClick={() => handleInput('left')}
            disabled={showHint}
            className={`flex flex-col items-center py-4 md:py-8 rounded-3xl ${showHint ? 'opacity-50' : ''}`}
         >
            <ArrowLeft size={32} className="md:w-12 md:h-12" />
            <span className="text-base md:text-lg">向左</span>
         </Button>
         <Button 
            variant="primary" 
            fullWidth 
            onClick={() => handleInput('right')}
            disabled={showHint}
            className={`flex flex-col items-center py-4 md:py-8 rounded-3xl ${showHint ? 'opacity-50' : ''}`}
         >
            <ArrowRight size={32} className="md:w-12 md:h-12" />
            <span className="text-base md:text-lg">向右</span>
         </Button>
      </div>
    </div>
  );
};

export default FlankerGame;