import React, { useState, useEffect, useRef } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface GoNoGoGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

// 1:1 Style Match from Cover Art (SignalScene)
const SignalLight = ({ state }: { state: 'red' | 'green' | 'off' }) => {
  // Config based on cover art hex codes
  const styles = {
    housing: "bg-[#212121] border-[#424242]",
    red: {
      base: "bg-[#B71C1C]",
      shadow: "shadow-[0_0_30px_#B71C1C] md:shadow-[0_0_50px_#B71C1C]"
    },
    yellow: {
      base: "bg-[#F57F17]",
      // Yellow isn't used in logic, but part of visual design
      shadow: "shadow-[0_0_30px_#F57F17]" 
    },
    green: {
      base: "bg-[#00E676]",
      shadow: "shadow-[0_0_30px_#00E676] md:shadow-[0_0_50px_#00E676]"
    }
  };

  return (
    <div className={`
      relative z-10 flex flex-col items-center justify-evenly shadow-2xl transition-all
      w-32 h-80 md:w-48 md:h-[30rem] rounded-[2rem] border-[6px] md:border-[8px]
      ${styles.housing}
    `}>
      {/* 1. Red Light */}
      <div className={`
         w-20 h-20 md:w-32 md:h-32 rounded-full transition-all duration-100 ease-in-out
         ${styles.red.base}
         ${state === 'red' ? `opacity-100 ${styles.red.shadow} scale-105` : 'opacity-20 scale-100'}
      `}></div>

      {/* 2. Yellow Light (Decoration - Always Dim/Off in this game logic) */}
      <div className={`
         w-20 h-20 md:w-32 md:h-32 rounded-full transition-all duration-100
         ${styles.yellow.base}
         opacity-20
      `}></div>

      {/* 3. Green Light */}
      <div className={`
         w-20 h-20 md:w-32 md:h-32 rounded-full transition-all duration-100 ease-in-out
         ${styles.green.base}
         ${state === 'green' ? `opacity-100 ${styles.green.shadow} scale-105` : 'opacity-20 scale-100'}
      `}></div>
    </div>
  );
};

const GoNoGoGame: React.FC<GoNoGoGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [lightState, setLightState] = useState<'red' | 'green' | 'off'>('off');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong' | 'missed'>('none');
  const [tutorialStep, setTutorialStep] = useState(0);
  const [waitingForClick, setWaitingForClick] = useState(false);
  
  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Difficulty adjustments: Hard mode is faster
  const showTime = difficulty === GameDifficulty.HARD ? 800 : 1200; 
  
  const startRound = () => {
    setLightState('off');
    setFeedback('none');
    setWaitingForClick(false);

    if (isTutorial) return;

    // Random delay before light turns on (1s to 2.5s)
    const delay = Math.random() * 1500 + 1000;
    
    timerRef.current = setTimeout(() => {
      // 30% chance of Red (No-Go), 70% Green (Go)
      const isGreen = Math.random() > 0.3;
      setLightState(isGreen ? 'green' : 'red');
      setWaitingForClick(true);

      // Auto-fail or success if time runs out
      timerRef.current = setTimeout(() => {
        if (isGreen) {
          // Should have clicked green but didn't
          setFeedback('missed');
          onScoreUpdate(-5);
          onWrong();
        } else {
          // Should NOT click red, and didn't -> Correct!
          setFeedback('correct');
          onScoreUpdate(5);
          onCorrect();
        }
        setLightState('off');
        setWaitingForClick(false);
        // Next round
        timerRef.current = setTimeout(startRound, 1000);
      }, showTime);

    }, delay);
  };

  useEffect(() => {
    if (!isTutorial) {
      startRound();
    } else {
      setShowHint(true);
      if (tutorialStep === 0) {
        setHintText(<>绿灯亮起时：<br/><span className="text-[#00E676] font-bold text-2xl drop-shadow-md">立即点击按钮</span></>);
        setLightState('green'); 
      } else if (tutorialStep === 1) {
         setHintText(<>红灯亮起时：<br/><span className="text-[#B71C1C] font-bold text-2xl drop-shadow-md">千万不要点！</span><br/>(什么都别做，等待)</>);
         setLightState('red'); 
      }
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [isTutorial, tutorialStep]);

  const handleHintConfirm = () => {
    setShowHint(false);
    if (isTutorial) {
        if (tutorialStep === 0) {
            setLightState('green');
            setWaitingForClick(true);
        } else if (tutorialStep === 1) {
            setLightState('red');
            setWaitingForClick(true);
            // Simulate waiting success
            timerRef.current = setTimeout(() => {
                setFeedback('correct'); 
                setTimeout(() => {
                    setFeedback('none');
                    if (onTutorialPass) onTutorialPass();
                }, 1000);
            }, 2000);
        }
    }
  };

  const handleAction = () => {
    if (!waitingForClick || showHint) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    setWaitingForClick(false);

    if (lightState === 'green') {
       // Correct Go
       setFeedback('correct');
       onScoreUpdate(10);
       onCorrect();
       
       if (isTutorial && tutorialStep === 0) {
         setTimeout(() => {
            setFeedback('none');
            setTutorialStep(1);
         }, 1000);
       } else if (!isTutorial) {
         setLightState('off');
         setTimeout(startRound, 500);
       }

    } else if (lightState === 'red') {
       // Failed No-Go
       setFeedback('wrong');
       onScoreUpdate(-10);
       onWrong();

       if (isTutorial && tutorialStep === 1) {
          setTimeout(() => {
            setFeedback('none');
            setLightState('red');
            setWaitingForClick(true);
          }, 1000);
       } else if (!isTutorial) {
          setLightState('off');
          setTimeout(startRound, 1000);
       }
    }
  };

  // Button Styles matching Dark Theme
  const buttonBaseClass = "w-full py-6 md:py-8 rounded-[2rem] text-3xl md:text-4xl font-black text-white shadow-lg transition-all transform active:scale-95 active:shadow-none flex items-center justify-center gap-4 border-b-8";
  const buttonActive = "bg-[#424242] border-[#212121] hover:bg-[#616161] hover:border-[#424242] active:border-b-0 active:translate-y-2";
  const buttonDisabled = "bg-[#212121] text-gray-600 border-[#111] cursor-not-allowed";

  return (
    // EXACT MATCH BACKGROUND COLOR FROM COVER (bg-gray-800)
    <div className="flex flex-col items-center h-full w-full py-4 bg-gray-800 relative overflow-hidden rounded-xl">
       
      {/* Blue Gradient Pulse Effect from Cover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent animate-pulse pointer-events-none"></div>

      {isTutorial && showHint && (
         <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
      )}

      {/* --- Main Light Area --- */}
      <div className="flex-1 flex items-center justify-center relative w-full min-h-0 z-10">
         <SignalLight state={lightState} />
         
         {/* Feedback Overlay - Simplified to not clash with the flat style */}
         {feedback !== 'none' && (
           <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              {feedback === 'correct' && (
                 <div className="text-[#00E676] drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] animate-bounce-short">
                    <span className="text-[10rem] leading-none font-black">✓</span>
                 </div>
              )}
              {feedback === 'wrong' && (
                 <div className="text-[#B71C1C] drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] animate-bounce-short">
                    <span className="text-[10rem] leading-none font-black">✕</span>
                 </div>
              )}
              {feedback === 'missed' && (
                 <div className="bg-gray-700/80 text-white px-8 py-4 rounded-2xl shadow-xl animate-pulse backdrop-blur-sm border-2 border-gray-600">
                    <span className="text-2xl md:text-4xl font-bold">错过了!</span>
                 </div>
              )}
           </div>
         )}
      </div>

      {/* --- Control Area - Dark Industrial Style --- */}
      <div className="flex-none w-full max-w-md px-6 pb-6 pt-4 z-10">
         <button
            onClick={handleAction}
            className={`
               ${buttonBaseClass}
               ${(lightState === 'off' || showHint) ? buttonDisabled : buttonActive}
            `}
         >
            <span className="drop-shadow-md tracking-[0.2em]">点击</span>
         </button>
      </div>
    </div>
  );
};

export default GoNoGoGame;