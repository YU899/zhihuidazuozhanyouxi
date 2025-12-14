import React from 'react';
import { ArrowRight, Hand } from 'lucide-react';

interface TutorialModalProps {
  message: React.ReactNode;
  onConfirm: () => void;
}

/**
 * TutorialModal (Visual Update)
 * 
 * Style: Immersive Overlay (No Box)
 * - Removed the white card container.
 * - Uses heavy text-shadow/drop-shadow for readability against any background.
 * - Uses a prominent "Glowing Arrow" style button for confirmation.
 */
const TutorialModal: React.FC<TutorialModalProps> = ({ message, onConfirm }) => {
  return (
    <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center px-6 bg-black/70 backdrop-blur-[2px] transition-all duration-300 animate-fade-in-up">
      
      {/* Decorative Pointer/Icon */}
      <div className="mb-6 text-yellow-400 animate-bounce-short drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
         <Hand size={64} fill="currentColor" strokeWidth={1.5} className="transform rotate-12" />
      </div>

      {/* Message Text - White with strong shadow for contrast */}
      <div className="text-2xl md:text-4xl font-black text-white text-center mb-12 leading-relaxed tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.9)] max-w-2xl">
         {message}
      </div>

      {/* Confirmation Button - Glowing Arrow Style */}
      <button 
        onClick={onConfirm}
        className="group relative flex items-center justify-center gap-3 bg-[#FF9800] hover:bg-[#F57C00] text-white text-xl md:text-2xl font-bold py-4 px-12 rounded-full shadow-[0_0_20px_rgba(255,152,0,0.6)] border-4 border-white transition-all transform hover:scale-105 active:scale-95"
      >
         <span>我知道了</span>
         <div className="bg-white text-[#E65100] rounded-full p-1">
            <ArrowRight size={24} strokeWidth={4} />
         </div>
      </button>

    </div>
  );
};

export default TutorialModal;