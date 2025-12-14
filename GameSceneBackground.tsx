import React from 'react';
import { GameType } from '../types';

interface GameSceneBackgroundProps {
  gameType: GameType;
  children?: React.ReactNode; 
  className?: string;
}

// --- SCENES ---

const StroopMarketScene = () => (
  <div className="absolute inset-0 bg-[#00BCD4] overflow-hidden flex flex-col items-center justify-center">
     <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
     <div className="relative z-10 animate-bounce-short">
         <div className="w-48 h-32 border-4 border-white rounded-lg relative overflow-hidden bg-white/10 backdrop-blur-sm">
             <div className="absolute inset-0 flex justify-evenly"><div className="w-1 h-full bg-white/50"></div><div className="w-1 h-full bg-white/50"></div></div>
             <div className="absolute bottom-2 left-2 w-10 h-10 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
             <div className="absolute bottom-2 left-14 w-12 h-16 bg-orange-400 rounded-md border-2 border-white shadow-sm rotate-12"></div>
             <div className="absolute bottom-2 right-4 w-12 h-12 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
         </div>
     </div>
  </div>
);

// Updated Cooking Scene Cover to match 3D Visuals
const CookingScene = () => (
  <div className="absolute inset-0 bg-[#EEEEEE] overflow-hidden flex items-center justify-center">
     {/* Stove Top */}
     <div className="absolute bottom-[-10%] w-full h-[40%] bg-[#E0E0E0]"></div>
     
     {/* Stove Base */}
     <div className="absolute bottom-8 w-56 h-20 bg-[#F5F5F5] rounded-xl shadow-lg border-b-4 border-gray-300 z-10 flex justify-center">
        <div className="w-48 h-4 bg-gray-800 rounded-full mt-2 opacity-10"></div>
     </div>
     
     {/* Fire */}
     <div className="absolute bottom-24 w-24 h-24 bg-orange-500 rounded-full blur-xl opacity-60 animate-pulse z-0"></div>
     
     {/* Wok - Dark Grey with Orange Handle */}
     <div className="relative z-20 transform -rotate-3 scale-110">
        {/* Pan Body */}
        <div className="w-48 h-20 bg-[#263238] rounded-b-[4rem] shadow-2xl relative overflow-hidden border-t-4 border-[#37474F] flex items-center justify-center">
           {/* Veggies inside */}
           <div className="absolute bottom-4 left-8 w-8 h-8 bg-[#66BB6A] rounded-full border-2 border-[#33691E]"></div>
           <div className="absolute bottom-6 right-10 w-10 h-6 bg-[#EF5350] rounded-full border-2 border-[#B71C1C] transform rotate-12"></div>
           <div className="absolute bottom-8 left-20 w-8 h-8 bg-[#AB47BC] rounded-full border-2 border-[#7B1FA2] ring-4 ring-[#AB47BC] ring-opacity-50"></div>
           <div className="absolute bottom-2 right-16 w-8 h-6 bg-[#FFEB3B] rounded-sm border-2 border-[#FBC02D]"></div>
        </div>
        {/* Main Handle (Orange) */}
        <div className="absolute bottom-12 left-[95%] w-28 h-7 bg-[#FF7043] rounded-r-full border-l-4 border-[#546E7A] transform -rotate-12 origin-left shadow-md flex items-center pr-2 justify-end">
           <div className="w-3 h-3 bg-black/20 rounded-full"></div>
        </div>
        {/* Helper Handle */}
        <div className="absolute bottom-14 right-[95%] w-8 h-4 bg-[#37474F] rounded-l-full transform rotate-12"></div>
     </div>
  </div>
);

const MahjongScene = () => (
  <div className="absolute inset-0 bg-[#2E7D32] overflow-hidden">
     <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(#1B5E20 1px, transparent 1px)`, backgroundSize: '4px 4px' }}></div>
     <div className="absolute -bottom-10 -right-10 opacity-50 animate-sway">
         <div className="w-40 h-52 bg-[#FFFDE7] rounded-2xl border-b-[12px] border-[#F57F17] flex items-center justify-center shadow-2xl transform -rotate-12">
            <span className="text-9xl font-serif text-[#2E7D32] font-black opacity-80 select-none">發</span>
         </div>
     </div>
  </div>
);

const SignalScene = () => (
  <div className="absolute inset-0 bg-gray-800 overflow-hidden flex items-center justify-center">
     <div className="w-20 h-44 bg-[#212121] rounded-2xl border-4 border-[#424242] flex flex-col items-center justify-evenly shadow-2xl relative z-10">
        <div className="w-10 h-10 bg-[#B71C1C] rounded-full animate-blink-red shadow-[0_0_10px_#B71C1C]"></div>
        <div className="w-10 h-10 bg-[#F57F17] rounded-full animate-blink-yellow shadow-[0_0_10px_#F57F17]"></div>
        <div className="w-10 h-10 bg-[#00E676] rounded-full animate-blink-green shadow-[0_0_10px_#00E676]"></div>
     </div>
  </div>
);

const SearchScene = () => (
  <div className="absolute inset-0 bg-[#FFF59D] overflow-hidden">
     <div className="absolute top-4 left-0 right-0 h-2 bg-[#FBC02D]"></div>
     <div className="absolute bottom-4 left-0 right-0 h-2 bg-[#FBC02D]"></div>
     <div className="absolute top-1/2 left-1/2 z-1 animate-scan">
        <div className="w-20 h-20 border-8 border-black bg-white/30 rounded-full shadow-xl flex items-center justify-center"><div className="w-16 h-16 bg-white/20 rounded-full"></div></div>
     </div>
  </div>
);

const FishScene = () => (
  <div className="absolute inset-0 bg-gradient-to-b from-[#4FC3F7] to-[#0288D1] overflow-hidden">
     <div className="absolute inset-0 flex items-center justify-center gap-2 animate-swim">
        <div className="w-8 h-5 bg-[#FF9800] rounded-full opacity-50"></div>
        <div className="w-12 h-8 bg-[#FF9800] rounded-full shadow-lg relative">
           <div className="absolute right-0 w-4 h-full bg-[#F57C00] rounded-r-full clip-triangle"></div>
        </div>
     </div>
  </div>
);

const WindowScene = () => (
  <div className="absolute inset-0 bg-[#1A237E] overflow-hidden flex items-end justify-center">
     <div className="w-3/4 h-3/4 bg-[#283593] rounded-t-xl grid grid-cols-3 gap-2 p-4 border-t-4 border-[#3949AB]">
        {[...Array(9)].map((_, i) => (<div key={i} className={`rounded-sm transition-colors duration-1000 ${i % 2 === 0 ? 'animate-pulse bg-[#FFEB3B]' : 'bg-[#1A237E]'}`}></div>))}
     </div>
  </div>
);

const ShapesScene = () => (
  <div className="absolute inset-0 bg-[#009688] overflow-hidden">
     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white opacity-50 text-4xl font-bold animate-pulse">↻</div>
  </div>
);

const TrailScene = () => (
  <div className="absolute inset-0 bg-[#FFF9C4] overflow-hidden">
     <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-white border-2 border-black rounded-full flex items-center justify-center font-bold text-xs shadow-md animate-bounce">1</div>
     <div className="absolute bottom-1/3 right-1/3 w-8 h-8 bg-white border-2 border-black rounded-full flex items-center justify-center font-bold text-xs shadow-md animate-bounce" style={{ animationDelay: '0.5s' }}>2</div>
  </div>
);


const GameSceneBackground: React.FC<GameSceneBackgroundProps> = ({ gameType, children, className = '' }) => {
  const renderBackground = () => {
    switch (gameType) {
      case GameType.STROOP: return <StroopMarketScene />;
      case GameType.N_BACK: return <MahjongScene />;
      case GameType.TASK_SWITCH: return <CookingScene />;
      case GameType.GO_NO_GO: return <SignalScene />;
      case GameType.VISUAL_SEARCH: return <SearchScene />;
      case GameType.FLANKER: return <FishScene />;
      case GameType.CORSI_BLOCK: return <WindowScene />;
      case GameType.MENTAL_ROTATION: return <ShapesScene />;
      case GameType.TRAIL_MAKING: return <TrailScene />;
      default: return <div className="bg-gray-200 w-full h-full"></div>;
    }
  };

  return (
    <div className={`absolute inset-0 w-full h-full ${className}`}>
      {renderBackground()}
      {children}
    </div>
  );
};

export default GameSceneBackground;