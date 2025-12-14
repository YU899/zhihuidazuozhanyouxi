import React, { useState, useEffect } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';

interface TrailMakingGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
}

const TrailMakingGame: React.FC<TrailMakingGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  difficulty = GameDifficulty.EASY
}) => {
  const [nodes, setNodes] = useState<{id: number, x: number, y: number, label: string}[]>([]);
  const [nextExpectedId, setNextExpectedId] = useState(1);
  const [lines, setLines] = useState<{x1: number, y1: number, x2: number, y2: number}[]>([]);
  
  // Tutorial Modal State
  const [showHint, setShowHint] = useState(false);
  const [hintText, setHintText] = useState<React.ReactNode>('');

  const generateLevel = () => {
    const count = isTutorial ? 5 : (difficulty === GameDifficulty.HARD ? 12 : 8);
    const newNodes = [];
    const margin = 10; 
    
    for (let i = 1; i <= count; i++) {
       let x, y, tooClose;
       let attempts = 0;
       do {
          x = Math.random() * (100 - 2 * margin) + margin;
          y = Math.random() * (100 - 2 * margin) + margin;
          tooClose = newNodes.some(n => Math.hypot(n.x - x, n.y - y) < 12); 
          attempts++;
       } while(tooClose && attempts < 50);
       
       newNodes.push({ id: i, x, y, label: i.toString() });
    }
    setNodes(newNodes);
    setNextExpectedId(1);
    setLines([]);
  };

  useEffect(() => {
    generateLevel();
    if (isTutorial) {
       setShowHint(true);
       setHintText(<>请按顺序点击数字：<br/><span className="font-bold text-pink-400 text-xl">1 → 2 → 3 ...</span></>);
    }
  }, [isTutorial, difficulty]);

  const handleHintConfirm = () => {
      setShowHint(false);
  };

  const handleNodeClick = (node: {id: number, x: number, y: number}) => {
     if (showHint) return;

     if (node.id === nextExpectedId) {
        onScoreUpdate(10);
        onCorrect();

        if (node.id > 1) {
           const prevNode = nodes.find(n => n.id === node.id - 1);
           if (prevNode) {
              setLines(prev => [...prev, { x1: prevNode.x, y1: prevNode.y, x2: node.x, y2: node.y }]);
           }
        }
        
        const next = nextExpectedId + 1;
        setNextExpectedId(next);

        if (next > nodes.length) {
           if (isTutorial && onTutorialPass) onTutorialPass();
           else setTimeout(generateLevel, 500);
        }

     } else if (node.id > nextExpectedId) {
        onScoreUpdate(-5);
        onWrong();
     }
  };

  return (
    <div className="w-full h-full p-2 md:p-4 relative flex flex-col items-center justify-center">
       
       {isTutorial && showHint && (
         <TutorialModal message={hintText} onConfirm={handleHintConfirm} />
       )}

       {/* Container with aspect ratio, max width/height to ensure fit */}
       <div className="relative w-full max-w-3xl aspect-[4/5] md:aspect-[4/3] bg-[#FFF9C4] rounded-xl shadow-inner border-4 md:border-8 border-[#F06292] overflow-hidden max-h-full z-0">
          {/* Notebook Lines */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 29px, #E91E63 30px)' }}></div>
          
          {/* Lines Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
             {lines.map((l, i) => (
                <line 
                   key={i} 
                   x1={`${l.x1}%`} y1={`${l.y1}%`} 
                   x2={`${l.x2}%`} y2={`${l.y2}%`} 
                   stroke="#880E4F" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5"
                />
             ))}
          </svg>

          {/* Nodes Layer - Always show so user can see context */}
          {nodes.map((node) => {
             const isDone = node.id < nextExpectedId;
             const isNext = node.id === nextExpectedId;
             return (
               <button
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  className={`
                     absolute transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-16 md:h-16 rounded-full border-2 md:border-4 font-black text-xl md:text-3xl flex items-center justify-center shadow-lg transition-all
                     ${isDone ? 'bg-pink-200 border-pink-400 text-pink-800' : 'bg-white border-gray-800 text-gray-800 hover:scale-110'}
                     ${isNext && !showHint && 'animate-pulse ring-4 ring-yellow-400 z-10'}
                  `}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
               >
                  {node.label}
               </button>
             )
          })}
       </div>
    </div>
  );
};

export default TrailMakingGame;