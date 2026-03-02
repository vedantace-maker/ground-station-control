import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ArtificialHorizon } from './components/ArtificialHorizon';
import { TelemetryCard } from './components/TelemetryCard';
import { GPSMap } from './components/GPSMap';
import { ArmControl } from './components/ArmControl';
import { SystemHealth } from './components/SystemHealth';
import { ConnectionBanner } from './components/ConnectionBanner';
import { FlightData } from './components/FlightData';
import { Plane, Wifi, Battery, Gauge, Compass, MoveVertical } from 'lucide-react';

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isArmed, setIsArmed] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [followDrone, setFollowDrone] = useState(true);
  
  // Simulated telemetry data with animation
  const [telemetry, setTelemetry] = useState({
    pitch: 2.5,
    roll: -1.2,
    yaw: 45.8,
    altitude: 125.3,
    batteryLevel: 78,
    voltage: 22.4,
    cpuTemp: 52,
    satelliteCount: 12,
  });

  // Simulate live telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => ({
        pitch: prev.pitch + (Math.random() - 0.5) * 0.5,
        roll: prev.roll + (Math.random() - 0.5) * 0.5,
        yaw: (prev.yaw + (Math.random() - 0.5) * 2 + 360) % 360,
        altitude: Math.max(0, prev.altitude + (Math.random() - 0.5) * 2),
        batteryLevel: Math.max(0, prev.batteryLevel - 0.01),
        voltage: Math.max(0, prev.voltage - 0.001),
        cpuTemp: 50 + Math.random() * 5,
        satelliteCount: 10 + Math.floor(Math.random() * 4),
      }));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Simulate occasional connection loss
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setIsConnected(false);
        setTimeout(() => setIsConnected(true), 3000);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const flightMode = isArmed ? 'STABILIZE' : 'MANUAL';
  const showLowBatteryWarning = telemetry.batteryLevel < 25;

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Connection Lost Banner */}
      <ConnectionBanner isConnected={isConnected} />
      
      {/* Top Navigation Bar */}
      <header className="h-16 bg-slate-900/90 backdrop-blur-sm border-b border-slate-700/50 flex items-center justify-between px-8 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Plane className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">QuadControl</span>
        </div>
        
        <div className="flex items-center gap-8">
          {/* Flight Mode */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700">
            <Gauge className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-400">{flightMode}</span>
          </div>
          
          {/* Connection Status */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
            <Wifi className={`w-4 h-4 ${isConnected ? 'text-green-400' : 'text-red-400'}`} />
            <span className={`text-sm font-medium ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          
          {/* Battery */}
          <div className="flex items-center gap-2">
            <Battery className={`w-5 h-5 ${showLowBatteryWarning ? 'text-red-400' : 'text-slate-400'}`} />
            <span className={`text-sm font-semibold ${showLowBatteryWarning ? 'text-red-400' : 'text-slate-300'}`}>
              {telemetry.batteryLevel.toFixed(0)}%
            </span>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Sidebar */}
        <Sidebar activeItem={activeNav} onItemClick={setActiveNav} />

        {/* Main Center Panel */}
        <main className="flex-1 overflow-y-auto p-8">
          {activeNav === 'dashboard' ? (
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl font-bold mb-8">Flight Dashboard</h1>
              
              {/* Artificial Horizon */}
              <div className="mb-12">
                <ArtificialHorizon pitch={telemetry.pitch} roll={telemetry.roll} />
              </div>
              
              {/* Telemetry Cards */}
              <div className="grid grid-cols-4 gap-4">
                <TelemetryCard
                  icon={MoveVertical}
                  label="Pitch"
                  value={telemetry.pitch}
                  unit="°"
                  color="text-cyan-400"
                />
                <TelemetryCard
                  icon={Gauge}
                  label="Roll"
                  value={telemetry.roll}
                  unit="°"
                  color="text-purple-400"
                />
                <TelemetryCard
                  icon={Compass}
                  label="Yaw"
                  value={telemetry.yaw}
                  unit="°"
                  color="text-amber-400"
                />
                <TelemetryCard
                  icon={Plane}
                  label="Altitude"
                  value={telemetry.altitude}
                  unit="m"
                  color="text-green-400"
                />
              </div>
            </div>
          ) : activeNav === 'flightdata' ? (
            <div className="max-w-7xl mx-auto">
              <FlightData 
                currentPitch={telemetry.pitch}
                currentRoll={telemetry.roll}
                currentYaw={telemetry.yaw}
              />
            </div>
          ) : (
            <div className="max-w-6xl mx-auto">
              <h1 className="text-3xl font-bold mb-8">
                {activeNav === 'map' && 'Map View'}
                {activeNav === 'logs' && 'Flight Logs'}
                {activeNav === 'settings' && 'Settings'}
              </h1>
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-12 border border-slate-700/50 text-center">
                <p className="text-slate-400 text-lg">This section is under development</p>
              </div>
            </div>
          )}
        </main>

        {/* Right Panel */}
        <aside className="w-96 bg-slate-900/80 backdrop-blur-sm border-l border-slate-700/50 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* GPS Map */}
            <GPSMap
              satelliteCount={telemetry.satelliteCount}
              followDrone={followDrone}
              onToggleFollow={() => setFollowDrone(!followDrone)}
            />
            
            {/* ARM Control */}
            <ArmControl isArmed={isArmed} onToggleArm={() => setIsArmed(!isArmed)} />
            
            {/* System Health */}
            <SystemHealth
              batteryLevel={telemetry.batteryLevel}
              voltage={telemetry.voltage}
              cpuTemp={telemetry.cpuTemp}
              showLowBatteryWarning={showLowBatteryWarning}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}