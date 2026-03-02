import React from 'react';
import { LucideIcon } from 'lucide-react';

interface TelemetryCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  color?: string;
}

export function TelemetryCard({ icon: Icon, label, value, unit, color = 'text-blue-400' }: TelemetryCardProps) {
  return (
    <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg hover:border-slate-600 transition-all">
      <div className="flex items-center gap-3 mb-3">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-slate-400 text-sm font-medium tracking-wide uppercase">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold text-white tracking-tight">{value.toFixed(1)}</span>
        <span className="text-slate-400 text-lg font-medium">{unit}</span>
      </div>
    </div>
  );
}
