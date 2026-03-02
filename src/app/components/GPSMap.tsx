import React from 'react';
import { Navigation } from 'lucide-react';

interface GPSMapProps {
  satelliteCount: number;
  followDrone: boolean;
  onToggleFollow: () => void;
}

export function GPSMap({ satelliteCount, followDrone, onToggleFollow }: GPSMapProps) {
  return (
    <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-300 font-semibold">GPS Location</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-green-400 text-sm font-medium">{satelliteCount} Sats</span>
        </div>
      </div>
      
      {/* Map placeholder with grid */}
      <div className="relative w-full h-64 bg-slate-900 rounded-xl overflow-hidden mb-4">
        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}></div>
        
        {/* Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-slate-600"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-px bg-slate-600"></div>
          </div>
        </div>
        
        {/* Drone marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 animate-ping absolute"></div>
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center shadow-lg relative z-10">
              <Navigation className="w-4 h-4 text-white" style={{ transform: 'rotate(45deg)' }} />
            </div>
          </div>
        </div>
        
        {/* Coordinates */}
        <div className="absolute bottom-2 left-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded">
          37.7749°N, 122.4194°W
        </div>
      </div>
      
      {/* Follow drone toggle */}
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-sm">Follow Drone</span>
        <button
          onClick={onToggleFollow}
          className={`relative w-12 h-6 rounded-full transition-colors ${
            followDrone ? 'bg-blue-500' : 'bg-slate-700'
          }`}
        >
          <div
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
              followDrone ? 'transform translate-x-6' : ''
            }`}
          ></div>
        </button>
      </div>
    </div>
  );
}
