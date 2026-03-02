import { MapPin, Navigation, Layers } from 'lucide-react';

interface MapPreviewProps {
  lat: number;
  lng: number;
  satellites: number;
}

export function MapPreview({ lat, lng, satellites }: MapPreviewProps) {
  return (
    <div className="relative w-full h-64 rounded-2xl overflow-hidden border border-slate-700 group bg-slate-900">
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1701390544948-f88cadb4aa73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRlbGxpdGUlMjBtYXAlMjBsYW5kc2NhcGUlMjB2aWV3fGVufDF8fHx8MTc3MjQzMTI5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
        alt="Map View" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ 
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
        }} 
      />

      {/* Drone Marker */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full border border-blue-500/30 flex items-center justify-center animate-[ping_2s_ease-in-out_infinite]">
            <div className="w-8 h-8 rounded-full border border-blue-400/60" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(59,130,246,1)]" />
        <Navigation className="w-6 h-6 text-white absolute -top-8 animate-bounce" fill="currentColor" />
      </div>

      {/* Info Overlay */}
      <div className="absolute top-3 left-3 flex flex-col gap-1">
        <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-mono text-slate-300 border border-white/10 flex items-center gap-2">
            <MapPin className="w-3 h-3 text-blue-400" />
            <span>{lat.toFixed(6)}, {lng.toFixed(6)}</span>
        </div>
      </div>

      <div className="absolute top-3 right-3">
         <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-mono text-slate-300 border border-white/10 flex items-center gap-2">
            <Layers className="w-3 h-3 text-green-400" />
            <span>SAT: {satellites}</span>
        </div>
      </div>
      
      <div className="absolute bottom-3 right-3">
          <button className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-600 transition-colors shadow-lg">
              Maximize Map
          </button>
      </div>
    </div>
  );
}
