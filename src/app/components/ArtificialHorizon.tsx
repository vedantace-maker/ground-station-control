import React, { useEffect, useState } from 'react';

interface ArtificialHorizonProps {
  pitch: number;
  roll: number;
}

export function ArtificialHorizon({ pitch, roll }: ArtificialHorizonProps) {
  return (
    <div className="relative w-80 h-80 mx-auto">
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-sky-900 to-amber-950 overflow-hidden border-4 border-slate-700">
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-300"
          style={{
            transform: `rotate(${-roll}deg)`,
          }}
        >
          <div
            className="w-full h-full relative"
            style={{
              transform: `translateY(${pitch * 2}px)`,
            }}
          >
            {/* Sky */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-sky-600 to-sky-700"></div>
            
            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-b from-amber-900 to-amber-950"></div>
            
            {/* Horizon line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white shadow-lg transform -translate-y-1/2"></div>
            
            {/* Pitch ladder */}
            {[-30, -20, -10, 10, 20, 30].map((angle) => (
              <div
                key={angle}
                className="absolute left-1/2 transform -translate-x-1/2"
                style={{ top: `calc(50% - ${angle * 2}px)` }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-12 h-0.5 bg-white/60"></div>
                  <span className="text-white/60 text-xs font-medium">{Math.abs(angle)}</span>
                  <div className="w-12 h-0.5 bg-white/60"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Aircraft symbol (fixed in center) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-1 bg-yellow-400 shadow-lg"></div>
                <div className="w-3 h-3 rounded-full border-2 border-yellow-400 bg-transparent"></div>
                <div className="w-16 h-1 bg-yellow-400 shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Roll indicator */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `rotate(${-roll}deg)` }}
          >
            {[-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].map((angle) => (
              <div
                key={angle}
                className="absolute top-3 left-1/2 transform -translate-x-1/2"
                style={{ transform: `rotate(${angle}deg)`, transformOrigin: `center ${160 - 12}px` }}
              >
                <div className={`${angle === 0 ? 'w-0.5 h-4 bg-yellow-400' : 'w-0.5 h-2 bg-white/60'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Roll indicator triangle */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-yellow-400"></div>
      </div>
      
      {/* Roll angle display */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-white/80 text-sm font-semibold">ROLL: {roll.toFixed(1)}°</div>
      </div>
    </div>
  );
}
