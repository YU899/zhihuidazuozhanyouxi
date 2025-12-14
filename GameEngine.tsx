import React, { useState, useEffect, useRef } from 'react';
import { GameDifficulty, GameType } from '../types';
import StroopGame from '../games/StroopGame';
import NBackGame from '../games/NBackGame';
import TaskSwitchGame from '../games/TaskSwitchGame';
// New Imports
import GoNoGoGame from '../games/GoNoGoGame';
import VisualSearchGame from '../games/VisualSearchGame';
import FlankerGame from '../games/FlankerGame';
import CorsiBlockGame from '../games/CorsiBlockGame';
import MentalRotationGame from '../games/MentalRotationGame';
import TrailMakingGame from '../games/TrailMakingGame';

import GameSceneBackground from '../components/GameSceneBackground';
import { X, Clock, Pause, Play, Home, RotateCcw } from 'lucide-react';

interface GameEngineProps {
  gameType: GameType;
  difficulty: GameDifficulty;
  onFinish: (score: number, correctCount: number, total: number) => void;
  onExit: () => void;
}

const GameEngine: React.FC<GameEngineProps> = ({ gameType, difficulty, onFinish, onExit }) => {
  // Set duration based on difficulty: Easy = 45s, Hard = 60s
  const initialDuration = difficulty === GameDifficulty.EASY ? 45 : 60;
  
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Use ref to clear interval
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          // Wait a tick to ensure UI renders 0 then finish
          setTimeout(() => onFinish(score, correctCount, totalCount), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [onFinish, score, correctCount, totalCount, isPaused]);

  const handleScoreUpdate = (points: number) => {
    setScore(prev => Math.max(0, prev + points));
  };

  const handleCorrect = () => {
    setCorrectCount(prev => prev + 1);
    setTotalCount(prev => prev + 1);
  };
  
  const handleWrong = () => {
    setTotalCount(prev => prev + 1);
  };

  const handleForceGameOver = () => {
      onFinish(score, correctCount, totalCount);
  };

  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  const renderGame = () => {
    const commonProps = {
      difficulty,
      onScoreUpdate: handleScoreUpdate,
      onCorrect: handleCorrect,
      onWrong: handleWrong
    };

    switch (gameType) {
      case GameType.STROOP:
        return <StroopGame {...commonProps} />;
      case GameType.N_BACK:
        return <NBackGame {...commonProps} />;
      case GameType.TASK_SWITCH:
        return <TaskSwitchGame {...commonProps} onGameOver={handleForceGameOver} />;
      case GameType.GO_NO_GO:
        return <GoNoGoGame {...commonProps} />;
      case GameType.VISUAL_SEARCH:
        return <VisualSearchGame {...commonProps} />;
      case GameType.FLANKER:
        return <FlankerGame {...commonProps} />;
      case GameType.CORSI_BLOCK:
        return <CorsiBlockGame {...commonProps} />;
      case GameType.MENTAL_ROTATION:
        return <MentalRotationGame {...commonProps} />;
      case GameType.TRAIL_MAKING:
        return <TrailMakingGame {...commonProps} />;
      default:
        return <div>Unknown Game</div>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* 1. Global Background (Visual Consistency) */}
      <GameSceneBackground gameType={gameType} />

      {/* 2. Semi-transparent Overlay for UI readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-0"></div>

      {/* 3. Game Content Container */}
      <div className="absolute inset-0 z-10 flex flex-col">
        
        {/* Floating Header */}
        <div className="px-4 py-4 flex justify-between items-start">
          <div className="flex flex-col gap-2">
             {/* Timer Pill */}
             <div className={`
               backdrop-blur-sm px-4 py-2 rounded-2xl font-bold flex items-center gap-2 text-xl shadow-lg border-2 border-white/50 w-fit transition-colors
               ${timeLeft <= 10 ? 'bg-red-500 text-white animate-pulse' : 'bg-white/90 text-[#7B1FA2]'}
             `}>
               <Clock size={20} />
               <span className="font-mono text-2xl">{timeLeft}s</span>
             </div>
             {/* Score */}
             <div className="text-white font-black text-2xl drop-shadow-md ml-1">
               {score} 分
             </div>
          </div>
          
          <div className="flex gap-3">
             {/* Pause Button */}
             <button 
               onClick={togglePause}
               className="bg-yellow-400 hover:bg-yellow-500 text-white p-3 rounded-full shadow-lg border-2 border-white/30 transition-transform active:scale-95"
             >
               <Pause size={28} fill="currentColor" />
             </button>

             {/* Home/Exit Button */}
             <button 
               onClick={onExit}
               className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg border-2 border-white/30 transition-transform active:scale-95"
             >
               <Home size={28} />
             </button>
          </div>
        </div>

        {/* The Game Area */}
        <div className="flex-1 w-full max-w-5xl mx-auto relative">
          {renderGame()}
        </div>
      </div>

      {/* 4. Pause Overlay Menu */}
      {isPaused && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center animate-fade-in-up">
           <div className="bg-white rounded-[2rem] p-8 w-full max-w-sm text-center shadow-2xl border-4 border-yellow-400">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">游戏暂停</h2>
              
              <div className="space-y-4">
                 <button 
                   onClick={togglePause}
                   className="w-full bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <Play fill="currentColor" /> 继续游戏
                 </button>
                 
                 <button 
                   onClick={() => window.location.reload()} // Quick restart hack or use a proper reset prop
                   className="w-full bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <RotateCcw /> 重新开始
                 </button>

                 <button 
                   onClick={onExit}
                   className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-xl font-bold py-4 rounded-xl shadow-md flex items-center justify-center gap-2"
                 >
                    <Home /> 退出
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default GameEngine;