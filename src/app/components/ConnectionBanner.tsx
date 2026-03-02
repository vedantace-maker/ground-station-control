import React from 'react';
import { WifiOff } from 'lucide-react';

interface ConnectionBannerProps {
  isConnected: boolean;
}

export function ConnectionBanner({ isConnected }: ConnectionBannerProps) {
  if (isConnected) return null;

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-2">
      <div className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-2xl border border-red-400 flex items-center gap-3">
        <WifiOff className="w-5 h-5 animate-pulse" />
        <div>
          <div className="font-bold">Connection Lost</div>
          <div className="text-sm text-red-100">Attempting to reconnect...</div>
        </div>
      </div>
    </div>
  );
}
