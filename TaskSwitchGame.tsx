import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GameDifficulty } from '../types';
import TutorialModal from '../components/TutorialModal';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Environment, ContactShadows, RoundedBox, Torus, Cylinder, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';

// ------------------------------------------------------------------
// TYPE DEFINITIONS & INTERFACES (严格类型定义)
// ------------------------------------------------------------------

// Game States managed by FSM
type GameState = 'IDLE' | 'COOKING' | 'ANIMATING' | 'EMERGENCY' | 'VICTORY' | 'GAME_OVER';

// Recipe Step Configuration
interface RecipeStep {
  id: string;
  name: string;
  instruction: string;
  icon: string;
  color: string;
  visualComponent: React.FC<any>; // 3D Component for this ingredient
}

// ------------------------------------------------------------------
// 3D ASSETS: PROCEDURAL GENERATION (程序化资产生成)
// ------------------------------------------------------------------

/**
 * 3D Ingredient: Oil (Liquid Surface)
 */
const IngredientOil = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
    <circleGeometry args={[1.4, 32]} />
    <meshStandardMaterial color="#FFC107" transparent opacity={0.8} roughness={0.2} metalness={0.1} />
  </mesh>
);

/**
 * 3D Ingredient: Eggs (Scrambled chunks)
 */
const IngredientEggs = () => {
  // Randomize positions slightly for natural look
  const chunks = useMemo(() => Array.from({ length: 8 }).map(() => ({
    pos: [Math.random() * 1.2 - 0.6, -0.4 + Math.random() * 0.2, Math.random() * 1.2 - 0.6] as [number, number, number],
    scale: 0.2 + Math.random() * 0.15
  })), []);
  
  return (
    <group>
      {chunks.map((chunk, i) => (
        <mesh key={i} position={chunk.pos} scale={chunk.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#FFEB3B" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * 3D Ingredient: Tomato (Red wedges)
 */
const IngredientTomato = () => {
  const chunks = useMemo(() => Array.from({ length: 6 }).map(() => ({
    pos: [Math.random() * 1.0 - 0.5, -0.3 + Math.random() * 0.2, Math.random() * 1.0 - 0.5] as [number, number, number],
    rot: [Math.random(), Math.random(), Math.random()] as [number, number, number]
  })), []);

  return (
    <group>
      {chunks.map((chunk, i) => (
        <mesh key={i} position={chunk.pos} rotation={chunk.rot}>
          <cylinderGeometry args={[0.2, 0.2, 0.1, 8]} />
          <meshStandardMaterial color="#F44336" />
        </mesh>
      ))}
    </group>
  );
};

/**
 * 3D Ingredient: Green Onion (Green particles)
 */
const IngredientOnion = () => {
  const chunks = useMemo(() => Array.from({ length: 15 }).map(() => ({
    pos: [Math.random() * 1.2 - 0.6, -0.2 + Math.random() * 0.2, Math.random() * 1.2 - 0.6] as [number, number, number],
  })), []);

  return (
    <group>
      {chunks.map((chunk, i) => (
        <mesh key={i} position={chunk.pos} rotation={[Math.random(), Math.random(), 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 6]} />
          <meshStandardMaterial color="#4CAF50" />
        </mesh>
      ))}
    </group>
  );
};

// Recipe Definition
const RECIPE: RecipeStep[] = [
  { id: 'OIL', name: '倒油', instruction: '1. 锅热了，请倒入食用油', icon: '🫗', color: 'bg-yellow-100 text-yellow-800', visualComponent: IngredientOil },
  { id: 'EGG', name: '鸡蛋', instruction: '2. 倒入搅拌好的鸡蛋液', icon: '🥚', color: 'bg-orange-100 text-orange-800', visualComponent: IngredientEggs },
  { id: 'TOMATO', name: '番茄', instruction: '3. 加入切好的番茄块', icon: '🍅', color: 'bg-red-100 text-red-800', visualComponent: IngredientTomato },
  { id: 'ONION', name: '葱花', instruction: '4. 最后撒上葱花提味', icon: '🥬', color: 'bg-green-100 text-green-800', visualComponent: IngredientOnion },
];

/**
 * The Main Stove & Wok Assembly
 */
const KitchenScene = ({ 
  completedSteps, 
  isEmergency, 
  isAnimating 
}: { 
  completedSteps: number; 
  isEmergency: boolean; 
  isAnimating: boolean;
}) => {
  const wokRef = useRef<THREE.Group>(null);
  
  // Frame Loop: Animation logic
  useFrame((state) => {
    if (!wokRef.current) return;

    // Normal cooking animation: Gentle toss
    if (isAnimating) {
       wokRef.current.position.y = Math.sin(state.clock.elapsedTime * 15) * 0.1;
       wokRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 15) * 0.05;
    } else if (isEmergency) {
       // Emergency animation: Violent shaking
       wokRef.current.position.x = Math.sin(state.clock.elapsedTime * 50) * 0.02;
       wokRef.current.position.z = Math.cos(state.clock.elapsedTime * 40) * 0.02;
    } else {
       // Idle: Reset
       wokRef.current.position.lerp(new THREE.Vector3(0, 0, 0), 0.1);
       wokRef.current.rotation.x = THREE.MathUtils.lerp(wokRef.current.rotation.x, 0, 0.1);
    }
  });

  return (
    <group position={[0, -1, 0]}>
      {/* 1. STOVE BASE (Rounded Beige Box) */}
      <group position={[0, -0.8, 0]}>
        <RoundedBox args={[3.5, 0.8, 3.5]} radius={0.3} smoothness={8} receiveShadow>
           <meshStandardMaterial color="#F5F5F5" roughness={0.6} />
        </RoundedBox>
        {/* Burner */}
        <mesh position={[0, 0.41, 0]} rotation={[-Math.PI/2, 0, 0]}>
           <circleGeometry args={[1.2, 32]} />
           <meshStandardMaterial color="#333" />
        </mesh>
        {/* Fire Light */}
        <pointLight 
           position={[0, 0.8, 0]} 
           color={isEmergency ? "#FF1744" : "#FF9800"} 
           intensity={isEmergency ? 4 : 1.5} 
           distance={4}
           decay={2}
        />
        {/* Emergency Fire Visuals */}
        {isEmergency && (
           <group position={[0, 0.5, 0]}>
             {[...Array(5)].map((_, i) => (
                <Float key={i} speed={5} rotationIntensity={2} floatIntensity={2}>
                   <mesh position={[Math.random()-0.5, Math.random(), Math.random()-0.5]}>
                      <dodecahedronGeometry args={[0.3]} />
                      <meshBasicMaterial color="#FF3D00" transparent opacity={0.7} />
                   </mesh>
                </Float>
             ))}
           </group>
        )}
      </group>

      {/* 2. THE WOK (Main Actor) */}
      <group ref={wokRef}>
         {/* Pan Body */}
         <mesh receiveShadow castShadow position={[0, 0.2, 0]}>
             <sphereGeometry args={[1.7, 64, 32, 0, Math.PI * 2, 0, 1.3]} />
             <meshStandardMaterial color="#37474F" roughness={0.7} metalness={0.3} side={THREE.DoubleSide} />
         </mesh>
         
         {/* Handle (Orange) */}
         <group position={[1.6, 1.4, 0]} rotation={[0, 0, -0.4]}>
            <mesh position={[1.2, 0, 0]} rotation={[0, 0, Math.PI/2]} castShadow>
               <cylinderGeometry args={[0.2, 0.2, 2.4, 16]} />
               <meshStandardMaterial color="#FF7043" />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI/2]}>
               <cylinderGeometry args={[0.15, 0.18, 0.6, 16]} />
               <meshStandardMaterial color="#546E7A" metalness={0.8} />
            </mesh>
         </group>

         {/* 3. CONTENTS (Layers) */}
         <group position={[0, 0.5, 0]}>
             {RECIPE.map((step, idx) => {
                 if (idx >= completedSteps) return null;
                 const Component = step.visualComponent;
                 return <Component key={step.id} />;
             })}
         </group>
      </group>

      {/* Shadows */}
      <ContactShadows position={[0, -1.3, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
    </group>
  );
};

// ------------------------------------------------------------------
// MAIN GAME COMPONENT (Game Logic Controller)
// ------------------------------------------------------------------

interface TaskSwitchGameProps {
  onScoreUpdate: (points: number) => void;
  onCorrect: () => void;
  onWrong: () => void;
  isTutorial?: boolean;
  onTutorialPass?: () => void;
  difficulty?: GameDifficulty;
  onGameOver?: () => void;
}

const TaskSwitchGame: React.FC<TaskSwitchGameProps> = ({ 
  onScoreUpdate, 
  onCorrect, 
  onWrong, 
  isTutorial = false,
  onTutorialPass,
  onGameOver,
  difficulty = GameDifficulty.EASY
}) => {
  // State Machine
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong' | 'emergency_cleared'>('none');
  
  // Refs for timers to ensure clean up
  const emergencyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- 1. INITIALIZATION ---
  useEffect(() => {
    // Start Game Flow
    setGameState('COOKING');
    setCurrentStepIndex(0);
    scheduleEmergency();

    return () => clearAllTimers();
  }, []);

  const clearAllTimers = () => {
    if (emergencyTimerRef.current) clearTimeout(emergencyTimerRef.current);
    if (failTimerRef.current) clearTimeout(failTimerRef.current);
  };

  // --- 2. EMERGENCY LOGIC (The Task Switch) ---
  const scheduleEmergency = () => {
    if (isTutorial || gameState === 'VICTORY' || gameState === 'GAME_OVER') return;

    // Random interval based on difficulty (5s - 10s)
    const delay = Math.random() * 5000 + 4000;
    
    emergencyTimerRef.current = setTimeout(() => {
        triggerEmergency();
    }, delay);
  };

  const triggerEmergency = () => {
     setGameState('EMERGENCY');
     // If user doesn't react in 3-5 seconds, Game Over (Burnt)
     const failTime = difficulty === GameDifficulty.HARD ? 3000 : 5000;
     failTimerRef.current = setTimeout(() => {
        handleBurnt();
     }, failTime);
  };

  const handleBurnt = () => {
     setGameState('GAME_OVER');
     onScoreUpdate(-20);
     if (onGameOver) onGameOver();
  };

  const resolveEmergency = () => {
     if (gameState !== 'EMERGENCY') return;
     
     // Success Logic
     clearAllTimers();
     setGameState('COOKING');
     setFeedback('emergency_cleared');
     onScoreUpdate(15); // Bonus for handling crisis
     onCorrect();
     
     setTimeout(() => setFeedback('none'), 1000);
     scheduleEmergency(); // Schedule next one
  };

  // --- 3. COOKING LOGIC (The Primary Task) ---
  const handleIngredientClick = (stepId: string) => {
     // Guard Clauses: Prevent interaction during wrong states
     if (gameState === 'EMERGENCY') {
        // Penalty for trying to cook during fire
        onWrong();
        setFeedback('wrong');
        setTimeout(() => setFeedback('none'), 500);
        return;
     }
     if (gameState !== 'COOKING') return;

     const currentStep = RECIPE[currentStepIndex];
     
     if (stepId === currentStep.id) {
        // Correct Ingredient
        setGameState('ANIMATING');
        onScoreUpdate(10);
        onCorrect();
        
        // Advance Step
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex); // Visuals update immediately
        
        // Animation delay before next input allowed
        setTimeout(() => {
           if (nextIndex >= RECIPE.length) {
              handleVictory();
           } else {
              setGameState('COOKING');
           }
        }, 1000);

     } else {
        // Wrong Ingredient
        onScoreUpdate(-5);
        onWrong();
        setFeedback('wrong');
        setTimeout(() => setFeedback('none'), 500);
     }
  };

  const handleVictory = () => {
     setGameState('VICTORY');
     clearAllTimers();
     if (isTutorial && onTutorialPass) {
        setTimeout(onTutorialPass, 2000);
     } else {
        // Auto restart or just show nice visual
        setTimeout(() => {
           // Reset for endless mode feel, or end game in engine
           // Here we just stop, engine handles level end via timer usually
        }, 2000);
     }
  };

  // --- 4. RENDER HELPERS ---
  const isEmergency = gameState === 'EMERGENCY';
  const currentInstruction = isEmergency 
      ? "🔥 火太大了！快关火！" 
      : gameState === 'VICTORY' 
         ? "🎉 美味出锅！" 
         : RECIPE[currentStepIndex]?.instruction || "准备烹饪...";

  return (
    <div className={`relative h-full w-full font-sans overflow-hidden transition-colors duration-500 ${isEmergency ? 'bg-red-900' : 'bg-[#CFD8DC]'}`}>
      
      {/* --- LAYER 1: 3D SCENE --- */}
      <div className="absolute inset-0 z-0">
          <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 5, 6], fov: 45 }}>
             <color attach="background" args={[isEmergency ? '#3E2723' : '#CFD8DC']} />
             
             {/* Dynamic Lighting */}
             <ambientLight intensity={isEmergency ? 0.2 : 0.6} />
             <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
             
             <Center position={[0, -0.5, 0]}>
                <KitchenScene 
                   completedSteps={currentStepIndex} 
                   isEmergency={isEmergency}
                   isAnimating={gameState === 'ANIMATING'}
                />
             </Center>
             
             <Environment preset="city" />
          </Canvas>
      </div>

      {/* --- LAYER 2: UI OVERLAY --- */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-4">
         
         {/* TOP: Instruction Panel */}
         <div className="flex justify-center mt-2 md:mt-6">
            <div className={`
               px-8 py-4 rounded-2xl shadow-xl border-b-4 transition-all duration-300 flex items-center gap-3
               ${isEmergency 
                  ? 'bg-red-600 border-red-800 text-white animate-pulse scale-110' 
                  : 'bg-white border-gray-200 text-gray-800'}
            `}>
               <span className="text-2xl md:text-3xl font-black tracking-wide text-center">
                  {currentInstruction}
               </span>
            </div>
         </div>

         {/* CENTER: Feedback Icons */}
         {feedback === 'wrong' && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl drop-shadow-2xl animate-bounce-short z-50">❌</div>
         )}
         {feedback === 'emergency_cleared' && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white bg-green-500 px-6 py-3 rounded-xl font-bold text-xl animate-fade-in-up z-50">
                危机解除！继续做菜
             </div>
         )}
         {gameState === 'VICTORY' && (
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center">
                <div className="text-9xl drop-shadow-2xl animate-bounce">🍲</div>
                <div className="text-white font-black text-4xl stroke-black drop-shadow-lg mt-4">做好了！</div>
             </div>
         )}

         {/* RIGHT: Emergency Knob (Crisis Manager) */}
         <div className="absolute right-4 bottom-32 md:right-10 md:top-1/2 pointer-events-auto z-50">
             <button 
               onClick={resolveEmergency}
               disabled={!isEmergency}
               className={`
                  w-24 h-24 md:w-32 md:h-32 rounded-full border-8 shadow-[0_10px_20px_rgba(0,0,0,0.5)]
                  flex flex-col items-center justify-center transition-all duration-200
                  ${isEmergency 
                     ? 'bg-red-500 border-red-700 animate-pulse cursor-pointer hover:scale-105 active:scale-95 ring-4 ring-yellow-400' 
                     : 'bg-gray-700 border-gray-600 cursor-not-allowed grayscale opacity-80'}
               `}
             >
                <div className="w-4 h-12 bg-white rounded-full mb-1"></div>
                <span className="text-white font-bold text-xs md:text-sm">紧急旋钮</span>
             </button>
             {isEmergency && <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-full whitespace-nowrap font-bold animate-bounce">点我关火!</div>}
         </div>

         {/* BOTTOM: Ingredient Bar (Primary Task) */}
         <div className="pointer-events-auto flex justify-center gap-4 mb-4 md:mb-8">
            {RECIPE.map((step) => {
               // Only show valid ingredients + maybe 1 distractor (simplified for now: show all)
               // Disable buttons if: Emergency, Animating, or Game Over
               const isDisabled = isEmergency || gameState === 'ANIMATING' || gameState === 'VICTORY' || gameState === 'GAME_OVER';
               const isCompleted = RECIPE.findIndex(s => s.id === step.id) < currentStepIndex;

               return (
                  <button
                     key={step.id}
                     onClick={() => handleIngredientClick(step.id)}
                     disabled={isDisabled || isCompleted}
                     className={`
                        flex flex-col items-center justify-center w-20 h-24 md:w-28 md:h-32 rounded-2xl border-b-8 transition-all duration-200 shadow-lg
                        ${isCompleted 
                           ? 'bg-gray-200 border-gray-300 opacity-50 cursor-default scale-90' 
                           : isDisabled 
                              ? 'bg-gray-100 border-gray-200 grayscale cursor-not-allowed' 
                              : `${step.color} border-black/10 hover:-translate-y-2 active:translate-y-0 active:border-b-0`}
                     `}
                  >
                     <span className="text-4xl md:text-5xl mb-2 filter drop-shadow-sm">{step.icon}</span>
                     <span className="font-bold text-sm md:text-base">{step.name}</span>
                  </button>
               )
            })}
         </div>
      </div>

      {/* Tutorial Overlay (Optional) - Adjusted top position to avoid overlap with instruction panel */}
      {isTutorial && (
         <div className="absolute top-32 md:top-40 left-1/2 -translate-x-1/2 bg-black/60 text-white px-6 py-2 rounded-full backdrop-blur-md z-50 pointer-events-none whitespace-nowrap">
            {isEmergency ? "教学：火大了！快点右边的旋钮！" : "教学：请按提示点击下方食材"}
         </div>
      )}
    </div>
  );
};

export default TaskSwitchGame;