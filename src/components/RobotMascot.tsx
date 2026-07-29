import React from 'react';

interface RobotMascotProps {
  className?: string;
}

export const RobotMascot: React.FC<RobotMascotProps> = ({ className = "w-20 h-24" }) => {
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* 3D Ambient Floor Shadow */}
      <div className="absolute -bottom-1.5 w-3/4 h-2.5 bg-black/40 dark:bg-black/60 rounded-full blur-md animate-pulse" />

      {/* Sleek 3D Glowing Circular Pedestal Platform */}
      <div className="absolute -bottom-2.5 w-full flex items-center justify-center pointer-events-none">
        <div className="w-14 sm:w-16 h-3 bg-gradient-to-r from-cyan-500/30 via-indigo-500/40 to-purple-500/30 rounded-full border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.6)] flex items-center justify-center animate-pulse">
          <div className="w-9 sm:w-11 h-1 bg-cyan-400/70 rounded-full blur-[0.5px]" />
        </div>
      </div>

      {/* Floating Robot Body */}
      <div className="relative w-full h-full flex flex-col items-center animate-float">
        
        {/* Antennae */}
        <div className="flex justify-between w-9 -mb-1 z-10">
          <div className="w-1.5 h-3 bg-slate-300 dark:bg-slate-600 rounded-t-full transform -rotate-12">
            <div className="w-2 h-2 -ml-0.2 -mt-1 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee] animate-pulse" />
          </div>
          <div className="w-1.5 h-3 bg-slate-300 dark:bg-slate-600 rounded-t-full transform rotate-12">
            <div className="w-2 h-2 -ml-0.2 -mt-1 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee] animate-pulse" />
          </div>
        </div>

        {/* Robot Head */}
        <div className="relative w-16 h-12 sm:w-20 sm:h-14 bg-gradient-to-b from-white via-slate-100 to-slate-200 dark:from-slate-100 dark:to-slate-300 rounded-[22px] border-2 border-slate-300/80 shadow-[0_8px_20px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden z-20">
          
          {/* Side Ears */}
          <div className="absolute -left-1.5 w-2 h-4 bg-slate-400 rounded-l-md" />
          <div className="absolute -right-1.5 w-2 h-4 bg-slate-400 rounded-r-md" />

          {/* Visor Screen */}
          <div className="w-[86%] h-[76%] bg-slate-950 rounded-[16px] border border-slate-800 flex items-center justify-evenly px-2 relative shadow-inner">
            
            {/* Cyan Glowing Eyes */}
            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee] flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full translate-x-0.5 -translate-y-0.5" />
            </div>
            
            <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee] flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 bg-white rounded-full translate-x-0.5 -translate-y-0.5" />
            </div>

            {/* Screen Reflection Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Neck Collar */}
        <div className="w-6 h-1 bg-slate-400 rounded-full z-10 my-0.5" />

        {/* Robot Torso */}
        <div className="relative w-14 h-12 sm:w-18 sm:h-14 bg-gradient-to-b from-white via-slate-100 to-slate-200 dark:from-slate-100 dark:to-slate-300 rounded-[20px] border-2 border-slate-300/80 shadow-[0_10px_25px_rgba(0,0,0,0.3)] flex flex-col items-center justify-between p-1.5 z-10">
          
          {/* Chest Arc Reactor Core */}
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-inner mt-0.5">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-ping" />
          </div>

          {/* Left Waving Arm */}
          <div className="absolute -left-2.5 top-1.5 w-3 h-7 bg-slate-200 border border-slate-300 rounded-full transform -rotate-45 origin-top animate-bounce">
            <div className="w-2 h-2 bg-slate-400 rounded-full absolute bottom-0 left-0.5" />
          </div>

          {/* Right Waving Arm */}
          <div className="absolute -right-2.5 top-1.5 w-3 h-7 bg-slate-200 border border-slate-300 rounded-full transform rotate-45 origin-top group-hover:rotate-90 transition-transform">
            <div className="w-2 h-2 bg-slate-400 rounded-full absolute bottom-0 left-0.5" />
          </div>

          {/* Curved Base */}
          <div className="w-10 h-1.5 bg-slate-300/80 rounded-b-full mb-0.5" />
        </div>

      </div>
    </div>
  );
};
