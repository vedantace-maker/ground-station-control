import { Battery, Signal, Wifi, WifiOff } from 'lucide-react';

interface TopNavProps {
  isConnected: boolean;
  batteryLevel: number;
  flightMode: string;
}

export function TopNav({ isConnected, batteryLevel, flightMode }: TopNavProps) {
  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-400';
    if (level > 20) return 'text-yellow-400';
    return 'text-red-500 animate-pulse';
  };

  const getSignalColor = (connected: boolean) => {
    return connected ? 'text-green-400' : 'text-red-500';
  };

  return (
    <header className="h-16 w-full bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-white tracking-wider">QUAD<span className="text-blue-500">CONTROL</span></h1>
        <div className="h-6 w-[1px] bg-slate-700 mx-2" />
        <span className="text-xs font-mono text-blue-400 bg-blue-900/30 px-2 py-1 rounded border border-blue-500/30">
          V 2.4.0
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 border border-slate-700">
          <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">MODE</span>
          <span className="text-sm font-bold text-white">{flightMode}</span>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <div className="flex items-center gap-2">
            {isConnected ? (
              <Wifi className={`w-5 h-5 ${getSignalColor(isConnected)}`} />
            ) : (
              <WifiOff className={`w-5 h-5 ${getSignalColor(isConnected)}`} />
            )}
            <span className={isConnected ? 'text-slate-200' : 'text-red-400'}>
              {isConnected ? 'CONNECTED' : 'DISCONNECTED'}
            </span>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'}`} />
          </div>

          <div className="flex items-center gap-2">
            <Battery className={`w-5 h-5 ${getBatteryColor(batteryLevel)}`} />
            <span className={`${getBatteryColor(batteryLevel)} font-mono`}>{batteryLevel}%</span>
          </div>
        </div>
      </div>
    </header>
  );
}
