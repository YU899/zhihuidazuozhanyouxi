import React, { useState, useEffect, useCallback } from 'react';
import { STROOP_COLORS, STROOP_WORDS } from '../constants';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface StroopGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

const StroopGame: React.FC<StroopGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false, 
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [currentWord, setCurrentWord] = useState('');
  const [currentColor, setCurrentColor] = useState(STROOP_COLORS[0]);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [tutorialProgress, setTutorialProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  
  // Tutorial State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const generateNewRound = useCallback(() => {
    setIsNavigating(false);
    setFeedback('none');
    const randomWordIdx = Math.floor(Math.random() * STROOP_WORDS.length);
    const randomColorIdx = Math.floor(Math.random() * STROOP_COLORS.length);
    setCurrentWord(STROOP_WORDS[randomWordIdx]);
    setCurrentColor(STROOP_COLORS[randomColorIdx]);
  }, []);

  // Initialize Tutorial Steps
  useEffect(() => {
    if (isTutorial) {
      setShowHint(true);
      if (tutorialProgress === 0) {
        setHintText(<>文字写着“绿色”，但颜色是<span className="text-red-400 font-bold mx-1">红色</span>。<br/>请点击下方的<span className="font-bold text-red-400 mx-1">红色按钮</span>！</>);
        // Ensure content is set for context
        setCurrentWord('绿色');
        setCurrentColor(STROOP_COLORS[0]); // Red
      } else if (tutorialProgress === 1) {
        setHintText(<>做得好！这次文字颜色是<span className="text-blue-400 font-bold mx-1">蓝色</span>。<br/>请点击<span className="font-bold text-blue-400 mx-1">蓝色按钮</span>。</>);
        setCurrentWord('红色');
        setCurrentColor(STROOP_COLORS[2]); // Blue
      } else {
        setHintText(<>最后一次！请忽略文字内容，只看<span className="text-green-400 font-bold mx-1">颜色</span>。</>);
        setCurrentWord('黄色');
        setCurrentColor(STROOP_COLORS[3]); // Green
      }
      setFeedback('none');
      setIsNavigating(false);
    }
  }, [isTutorial, tutorialProgress]);

  const handleHintConfirm = () => {
    setShowHint(false);
  };

  // Initial game start (Normal mode only)
  useEffect(() => {
    if (!isTutorial) {
      generateNewRound();
    }
  }, [isTutorial, generateNewRound]);

  const handleChoice = (colorValue: string) => {
    if (isNavigating || showHint) return;

    const isCorrect = colorValue === currentColor.value;

    if (isTutorial) {
      if (isCorrect) {
        setFeedback('correct');
        setIsNavigating(true);
        setTimeout(() => {
           const nextProgress = tutorialProgress + 1;
           if (nextProgress >= 3) {
              if (onTutorialPass) onTutorialPass();
           } else {
              setTutorialProgress(nextProgress);
           }
        }, 800);
      } else {
        setFeedback('wrong');
        setIsNavigating(true);
        setTimeout(() => {
          setFeedback('none');
          setIsNavigating(false);
        }, 800);
      }
      return;
    }

    // Normal Game Logic
    setIsNavigating(true);
    if (isCorrect) {
      setFeedback('correct');
      onScoreUpdate(10);
      onCorrect();
      setTimeout(generateNewRound, 500);
    } else {
      setFeedback('wrong');
      onScoreUpdate(-5);
      onWrong();
      setTimeout(() => {
         setFeedback('none');
         setIsNavigating(false);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col items-center h-full w-full py-2 md:py-4 relative">
      
      {/* Modal Overlay for Tutorial */}
      {isTutorial && showHint && (
         <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {!isTutorial && (
        <div className="flex-none text-lg md:text-2xl text-white drop-shadow-md mb-2 font-bold bg-black/20 px-6 py-2 rounded-full backdrop-blur-sm text-center mx-2 z-10">
          请点击文字显示的<span className="text-yellow-300 mx-1">颜色</span>
        </div>
      )}

      {/* Stimulus Area */}
      <div className="flex-1 flex items-center justify-center w-full relative min-h-0 my-2 z-0">
         {/* Removed strict !showHint check so user can see the word "Green" colored Red while reading the instruction */}
         <div className="relative z-10 p-8 md:p-12 bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] border-4 md:border-8 border-white transform transition-transform hover:scale-105 duration-300 max-w-[90%] flex items-center justify-center aspect-square md:aspect-auto">
            {feedback !== 'none' && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/95 rounded-2xl z-20 animate-fade-in-up">
                 <span className={`text-5xl md:text-6xl font-black ${feedback === 'correct' ? 'text-green-600' : 'text-red-500'}`}>
                    {feedback === 'correct' ? '✓' : 'X'}
                 </span>
              </div>
            )}
            
            <h1 
              className="text-6xl sm:text-7xl md:text-9xl font-black tracking-widest transition-all duration-300 select-none whitespace-nowrap"
              style={{ 
                color: currentColor.value,
                textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
              }}
            >
              {currentWord}
            </h1>
         </div>
      </div>

      {/* Controls */}
      <div className="flex-none w-full max-w-3xl px-4 pb-4 md:pb-8 z-10">
        <div className="grid grid-cols-2 gap-3 md:gap-6 h-32 md:h-48">
          {STROOP_COLORS.map((color) => (
            <button
              key={color.value}
              onClick={() => handleChoice(color.value)}
              disabled={(isNavigating && feedback !== 'none') || showHint}
              className={`
                group relative overflow-hidden rounded-2xl shadow-[0_4px_0_rgba(0,0,0,0.2)] md:shadow-[0_6px_0_rgba(0,0,0,0.2)] transition-all duration-150 active:scale-95 active:translate-y-1 active:shadow-none
                ${isNavigating || showHint ? 'cursor-not-allowed opacity-90' : 'cursor-pointer hover:brightness-110'}
                border-2 border-white/20 flex items-center justify-center
              `}
              style={{
                backgroundColor: color.value,
              }}
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>
              <span className="relative z-10 text-2xl md:text-4xl font-black text-white drop-shadow-md">
                {color.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StroopGame;