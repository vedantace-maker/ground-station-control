import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, Radio, AlertTriangle, TrendingUp } from 'lucide-react';

interface FlightDataPoint {
  timestamp: number;
  pitch: number;
  roll: number;
  yaw: number;
  targetPitch: number;
  targetRoll: number;
  targetYaw: number;
}

interface PWMInputs {
  roll: number;
  pitch: number;
  yaw: number;
  throttle: number;
  mode1: boolean;
  mode2: boolean;
}

interface FlightDataProps {
  currentPitch: number;
  currentRoll: number;
  currentYaw: number;
}

export function FlightData({ currentPitch, currentRoll, currentYaw }: FlightDataProps) {
  const [chartData, setChartData] = useState<FlightDataPoint[]>([]);
  const [pwmInputs, setPwmInputs] = useState<PWMInputs>({
    roll: 1500,
    pitch: 1500,
    yaw: 1500,
    throttle: 1200,
    mode1: false,
    mode2: true,
  });

  // Target values (desired angles)
  const [targetValues] = useState({
    pitch: 0,
    roll: 0,
    yaw: 45,
  });

  // Calculate errors
  const errors = {
    pitch: currentPitch - targetValues.pitch,
    roll: currentRoll - targetValues.roll,
    yaw: ((currentYaw - targetValues.yaw + 180) % 360) - 180, // Handle wrapping
  };

  // Update chart data
  useEffect(() => {
    const interval = setInterval(() => {
      setChartData((prev) => {
        const newData = [
          ...prev,
          {
            timestamp: Date.now(),
            pitch: currentPitch,
            roll: currentRoll,
            yaw: currentYaw,
            targetPitch: targetValues.pitch,
            targetRoll: targetValues.roll,
            targetYaw: targetValues.yaw,
          },
        ];
        // Keep only last 50 data points
        return newData.slice(-50);
      });
    }, 200);

    return () => clearInterval(interval);
  }, [currentPitch, currentRoll, currentYaw, targetValues]);

  // Simulate PWM input changes
  useEffect(() => {
    const interval = setInterval(() => {
      setPwmInputs((prev) => ({
        roll: Math.max(1000, Math.min(2000, prev.roll + (Math.random() - 0.5) * 20)),
        pitch: Math.max(1000, Math.min(2000, prev.pitch + (Math.random() - 0.5) * 20)),
        yaw: Math.max(1000, Math.min(2000, prev.yaw + (Math.random() - 0.5) * 20)),
        throttle: Math.max(1000, Math.min(2000, prev.throttle + (Math.random() - 0.5) * 30)),
        mode1: prev.mode1,
        mode2: prev.mode2,
      }));
    }, 300);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${date.getMinutes()}:${date.getSeconds().toString().padStart(2, '0')}`;
  };

  const getPWMPercentage = (value: number) => {
    return ((value - 1000) / 1000) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Activity className="w-8 h-8 text-blue-400" />
        <h1 className="text-3xl font-bold">Flight Data Analysis</h1>
      </div>

      {/* Real-time Angle Charts */}
      <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          Real-time Angle Monitoring
        </h2>
        
        <div className="grid grid-cols-3 gap-6">
          {/* Pitch Chart */}
          <div>
            <h3 className="text-sm font-medium text-slate-400 mb-3">Pitch Angle (°)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={formatTime}
                  stroke="#94a3b8"
                  style={{ fontSize: '10px' }}
                />
                <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="pitch" stroke="#22d3ee" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="targetPitch" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Roll Chart */}
          <div>
            <h3 className="text-sm font-medium text-slate-400 mb-3">Roll Angle (°)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={formatTime}
                  stroke="#94a3b8"
                  style={{ fontSize: '10px' }}
                />
                <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="roll" stroke="#a855f7" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="targetRoll" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Yaw Chart */}
          <div>
            <h3 className="text-sm font-medium text-slate-400 mb-3">Yaw Angle (°)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="timestamp" 
                  tickFormatter={formatTime}
                  stroke="#94a3b8"
                  style={{ fontSize: '10px' }}
                />
                <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} domain={[0, 360]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #475569',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="yaw" stroke="#fbbf24" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="targetYaw" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-cyan-400"></div>
            <span className="text-slate-400">Pitch (Actual)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-purple-400"></div>
            <span className="text-slate-400">Roll (Actual)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-amber-400"></div>
            <span className="text-slate-400">Yaw (Actual)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-orange-500" style={{ strokeDasharray: '5 5' }}></div>
            <span className="text-slate-400">Target (Desired)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Actual vs Target Data Table */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Flight Data Comparison</h2>
          
          <div className="overflow-hidden rounded-lg border border-slate-700">
            <table className="w-full text-sm">
              <thead className="bg-slate-900">
                <tr>
                  <th className="text-left p-3 text-slate-400 font-medium">Parameter</th>
                  <th className="text-right p-3 text-slate-400 font-medium">Target</th>
                  <th className="text-right p-3 text-slate-400 font-medium">Actual</th>
                  <th className="text-right p-3 text-slate-400 font-medium">Unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="p-3 text-cyan-400 font-medium">Pitch</td>
                  <td className="p-3 text-right font-mono text-white">{targetValues.pitch.toFixed(2)}</td>
                  <td className="p-3 text-right font-mono text-cyan-400 font-semibold">{currentPitch.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-400">°</td>
                </tr>
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="p-3 text-purple-400 font-medium">Roll</td>
                  <td className="p-3 text-right font-mono text-white">{targetValues.roll.toFixed(2)}</td>
                  <td className="p-3 text-right font-mono text-purple-400 font-semibold">{currentRoll.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-400">°</td>
                </tr>
                <tr className="hover:bg-slate-700/30 transition-colors">
                  <td className="p-3 text-amber-400 font-medium">Yaw</td>
                  <td className="p-3 text-right font-mono text-white">{targetValues.yaw.toFixed(2)}</td>
                  <td className="p-3 text-right font-mono text-amber-400 font-semibold">{currentYaw.toFixed(2)}</td>
                  <td className="p-3 text-right text-slate-400">°</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/30">
            <div className="text-xs text-blue-400 font-medium mb-1">Calculation Source</div>
            <div className="text-xs text-slate-400">Actual: IMU Sensor Fusion (Gyro + Accel)</div>
            <div className="text-xs text-slate-400">Target: Flight Controller Setpoint</div>
          </div>
        </div>

        {/* Error and Deviation Analysis */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-400" />
            Error Analysis
          </h2>
          
          <div className="space-y-4">
            {/* Pitch Error */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Pitch Error</span>
                <span className={`text-lg font-bold font-mono ${Math.abs(errors.pitch) > 5 ? 'text-red-400' : 'text-green-400'}`}>
                  {errors.pitch > 0 ? '+' : ''}{errors.pitch.toFixed(3)}°
                </span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${Math.abs(errors.pitch) > 5 ? 'bg-red-500' : 'bg-green-500'} transition-all`}
                  style={{ width: `${Math.min(Math.abs(errors.pitch) * 10, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Roll Error */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Roll Error</span>
                <span className={`text-lg font-bold font-mono ${Math.abs(errors.roll) > 5 ? 'text-red-400' : 'text-green-400'}`}>
                  {errors.roll > 0 ? '+' : ''}{errors.roll.toFixed(3)}°
                </span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${Math.abs(errors.roll) > 5 ? 'bg-red-500' : 'bg-green-500'} transition-all`}
                  style={{ width: `${Math.min(Math.abs(errors.roll) * 10, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Yaw Error */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Yaw Error</span>
                <span className={`text-lg font-bold font-mono ${Math.abs(errors.yaw) > 10 ? 'text-red-400' : 'text-green-400'}`}>
                  {errors.yaw > 0 ? '+' : ''}{errors.yaw.toFixed(3)}°
                </span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${Math.abs(errors.yaw) > 10 ? 'bg-red-500' : 'bg-green-500'} transition-all`}
                  style={{ width: `${Math.min(Math.abs(errors.yaw) * 2, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* RMS Error */}
            <div className="mt-6 p-4 bg-slate-900/50 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">RMS Error (Combined)</span>
                <span className="text-2xl font-bold text-white font-mono">
                  {Math.sqrt((errors.pitch ** 2 + errors.roll ** 2 + errors.yaw ** 2) / 3).toFixed(3)}°
                </span>
              </div>
            </div>

            {/* Deviation Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Max Dev</div>
                <div className="text-sm font-bold text-white">
                  {Math.max(Math.abs(errors.pitch), Math.abs(errors.roll), Math.abs(errors.yaw)).toFixed(2)}°
                </div>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Avg Dev</div>
                <div className="text-sm font-bold text-white">
                  {((Math.abs(errors.pitch) + Math.abs(errors.roll) + Math.abs(errors.yaw)) / 3).toFixed(2)}°
                </div>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500 mb-1">Status</div>
                <div className={`text-sm font-bold ${Math.abs(errors.pitch) < 5 && Math.abs(errors.roll) < 5 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {Math.abs(errors.pitch) < 5 && Math.abs(errors.roll) < 5 ? 'STABLE' : 'ADJUSTING'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PWM Radio Input Monitoring */}
      <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Radio className="w-5 h-5 text-green-400" />
          Radio Control Input (PWM)
        </h2>

        <div className="grid grid-cols-4 gap-6 mb-6">
          {/* Roll PWM */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400 font-medium">Roll</span>
              <span className="text-xs text-slate-500">{pwmInputs.roll.toFixed(0)} μs</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-purple-500 transition-all"
                style={{ width: `${getPWMPercentage(pwmInputs.roll)}%` }}
              ></div>
            </div>
            <div className="text-2xl font-bold text-purple-400 font-mono">{pwmInputs.roll.toFixed(0)}</div>
            <div className="text-xs text-slate-500 mt-1">Range: 1000-2000 μs</div>
          </div>

          {/* Pitch PWM */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400 font-medium">Pitch</span>
              <span className="text-xs text-slate-500">{pwmInputs.pitch.toFixed(0)} μs</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-cyan-500 transition-all"
                style={{ width: `${getPWMPercentage(pwmInputs.pitch)}%` }}
              ></div>
            </div>
            <div className="text-2xl font-bold text-cyan-400 font-mono">{pwmInputs.pitch.toFixed(0)}</div>
            <div className="text-xs text-slate-500 mt-1">Range: 1000-2000 μs</div>
          </div>

          {/* Yaw PWM */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400 font-medium">Yaw</span>
              <span className="text-xs text-slate-500">{pwmInputs.yaw.toFixed(0)} μs</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${getPWMPercentage(pwmInputs.yaw)}%` }}
              ></div>
            </div>
            <div className="text-2xl font-bold text-amber-400 font-mono">{pwmInputs.yaw.toFixed(0)}</div>
            <div className="text-xs text-slate-500 mt-1">Range: 1000-2000 μs</div>
          </div>

          {/* Throttle PWM */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400 font-medium">Throttle</span>
              <span className="text-xs text-slate-500">{pwmInputs.throttle.toFixed(0)} μs</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-green-500 transition-all"
                style={{ width: `${getPWMPercentage(pwmInputs.throttle)}%` }}
              ></div>
            </div>
            <div className="text-2xl font-bold text-green-400 font-mono">{pwmInputs.throttle.toFixed(0)}</div>
            <div className="text-xs text-slate-500 mt-1">Range: 1000-2000 μs</div>
          </div>
        </div>

        {/* Mode Switches */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-slate-300 mb-1">Mode Switch 1</div>
                <div className="text-xs text-slate-500">AUX Channel 5</div>
              </div>
              <div className={`px-4 py-2 rounded-lg font-bold text-sm ${pwmInputs.mode1 ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                {pwmInputs.mode1 ? 'ACTIVE' : 'INACTIVE'}
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-slate-300 mb-1">Mode Switch 2</div>
                <div className="text-xs text-slate-500">AUX Channel 6</div>
              </div>
              <div className={`px-4 py-2 rounded-lg font-bold text-sm ${pwmInputs.mode2 ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                {pwmInputs.mode2 ? 'ACTIVE' : 'INACTIVE'}
              </div>
            </div>
          </div>
        </div>

        {/* Signal Quality */}
        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <div className="text-xs text-slate-500 mb-1">Signal Strength</div>
            <div className="text-lg font-bold text-green-400">98%</div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <div className="text-xs text-slate-500 mb-1">Packet Loss</div>
            <div className="text-lg font-bold text-green-400">0.2%</div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <div className="text-xs text-slate-500 mb-1">Latency</div>
            <div className="text-lg font-bold text-blue-400">12ms</div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3 text-center">
            <div className="text-xs text-slate-500 mb-1">Link Quality</div>
            <div className="text-lg font-bold text-green-400">GOOD</div>
          </div>
        </div>
      </div>
    </div>
  );
}
