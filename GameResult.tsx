import React from 'react';
import { GameResult } from '../types';
import Button from '../components/Button';
import { Star, RefreshCw, Home } from 'lucide-react';
import { GAMES } from '../constants';

interface GameResultProps {
  result: GameResult;
  onReplay: () => void;
  onHome: () => void;
}

const GameResultScreen: React.FC<GameResultProps> = ({ result, onReplay, onHome }) => {
  const gameConfig = GAMES.find(g => g.id === result.gameType);
  
  const accuracy = result.totalCount > 0 
    ? Math.round((result.correctCount / result.totalCount) * 100) 
    : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center">
      <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 w-full text-center relative overflow-visible border-4 border-orange-100">
        
        {/* Floating Stars */}
        <div className="flex justify-center gap-4 -mt-20 mb-8">
           {[1, 2, 3].map((starIdx) => (
             <div 
                key={starIdx} 
                className={`transform transition-all duration-1000 ${starIdx <= result.stars ? 'scale-100' : 'scale-75 opacity-30 grayscale'}`}
                style={{ transitionDelay: `${starIdx * 200}ms` }}
             >
                <div className="bg-yellow-400 p-4 rounded-full border-4 border-white shadow-lg">
                   <Star size={48} className="text-white fill-current" />
                </div>
             </div>
           ))}
        </div>

        <h2 className="text-4xl font-bold text-gray-800 mb-2">
          {result.stars === 3 ? '太棒了！' : result.stars === 2 ? '做得不错！' : '继续加油！'}
        </h2>
        <p className="text-gray-500 text-lg mb-8">
            在 {gameConfig?.title} 中取得了优异成绩
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
           <div className="bg-orange-50 p-4 rounded-2xl">
              <div className="text-gray-500 text-sm mb-1">总得分</div>
              <div className="text-4xl font-black text-primary">{result.score}</div>
           </div>
           <div className="bg-blue-50 p-4 rounded-2xl">
              <div className="text-gray-500 text-sm mb-1">正确率</div>
              <div className="text-4xl font-black text-blue-600">{accuracy}%</div>
           </div>
        </div>

        <div className="space-y-4">
          <Button onClick={onReplay} size="xl" fullWidth className="flex items-center justify-center gap-2">
            <RefreshCw /> 再玩一次
          </Button>
          <Button onClick={onHome} variant="outline" size="lg" fullWidth className="flex items-center justify-center gap-2">
            <Home /> 返回首页
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameResultScreen;