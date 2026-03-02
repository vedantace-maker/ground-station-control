import { Activity, Battery, BatteryWarning, Cpu, Thermometer } from 'lucide-react';

interface SystemStatusProps {
  batteryLevel: number;
  batteryVoltage: number;
  cpuLoad: number;
  temperature: number;
}

export function SystemStatus({ batteryLevel, batteryVoltage, cpuLoad, temperature }: SystemStatusProps) {
  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-4 backdrop-blur-sm">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
        <Activity className="w-4 h-4" /> System Health
      </h3>
      
      <div className="space-y-4">
        {/* Battery Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-300">
            <span className="flex items-center gap-1.5"><Battery className="w-3.5 h-3.5" /> Battery</span>
            <span className={batteryLevel < 20 ? 'text-red-400 animate-pulse' : 'text-blue-400'}>{batteryLevel}% ({batteryVoltage}V)</span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                batteryLevel > 50 ? 'bg-gradient-to-r from-green-500 to-green-400' :
                batteryLevel > 20 ? 'bg-gradient-to-r from-yellow-500 to-orange-400' :
                'bg-gradient-to-r from-red-500 to-red-600'
              }`} 
              style={{ width: `${batteryLevel}%` }}
            />
          </div>
        </div>

        {/* CPU Load */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-300">
            <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5" /> CPU Load</span>
            <span className={cpuLoad > 80 ? 'text-red-400' : 'text-blue-400'}>{cpuLoad}%</span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 bg-blue-500`} 
              style={{ width: `${cpuLoad}%` }}
            />
          </div>
        </div>

        {/* Temperature */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-700/50">
             <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Thermometer className="w-4 h-4 text-orange-400" />
                <span>Core Temp</span>
             </div>
             <span className="text-sm font-bold font-mono text-white">{temperature}°C</span>
        </div>
      </div>
    </div>
  );
}
