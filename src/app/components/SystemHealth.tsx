import React from 'react';
import { Battery, Cpu, Thermometer, AlertCircle } from 'lucide-react';

interface SystemHealthProps {
  batteryLevel: number;
  voltage: number;
  cpuTemp: number;
  showLowBatteryWarning: boolean;
}

export function SystemHealth({ batteryLevel, voltage, cpuTemp, showLowBatteryWarning }: SystemHealthProps) {
  const getBatteryColor = () => {
    if (batteryLevel > 50) return 'bg-green-500';
    if (batteryLevel > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
      <h3 className="text-slate-300 font-semibold mb-4">System Health</h3>
      
      {/* Low Battery Warning */}
      {showLowBatteryWarning && (
        <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <div>
            <div className="text-red-400 text-sm font-semibold">Low Battery Warning</div>
            <div className="text-red-300 text-xs">Return to home immediately</div>
          </div>
        </div>
      )}
      
      {/* Battery */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Battery className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 text-sm font-medium">Battery</span>
          </div>
          <span className="text-white font-bold">{batteryLevel}%</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${getBatteryColor()} transition-all duration-500`}
            style={{ width: `${batteryLevel}%` }}
          ></div>
        </div>
        <div className="text-slate-500 text-xs mt-1">{voltage.toFixed(2)}V</div>
      </div>
      
      {/* CPU Temperature */}
      <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl mb-3">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 text-sm">CPU Temp</span>
        </div>
        <span className="text-white font-semibold">{cpuTemp}°C</span>
      </div>
      
      {/* CPU Load */}
      <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 text-sm">CPU Load</span>
        </div>
        <span className="text-white font-semibold">45%</span>
      </div>
    </div>
  );
}
