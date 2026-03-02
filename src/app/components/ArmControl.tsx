import React, { useState } from 'react';
import { Shield, ShieldAlert, AlertTriangle } from 'lucide-react';

interface ArmControlProps {
  isArmed: boolean;
  onToggleArm: () => void;
}

export function ArmControl({ isArmed, onToggleArm }: ArmControlProps) {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    if (!isArmed) {
      setShowModal(true);
    } else {
      onToggleArm();
    }
  };

  const handleConfirm = () => {
    setShowModal(false);
    onToggleArm();
  };

  return (
    <>
      <div className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-lg">
        <h3 className="text-slate-300 font-semibold mb-4">Flight Control</h3>
        
        <button
          onClick={handleClick}
          className={`w-full py-6 rounded-xl font-bold text-lg transition-all shadow-lg ${
            isArmed
              ? 'bg-red-500 hover:bg-red-600 text-white border-2 border-red-400'
              : 'bg-green-500 hover:bg-green-600 text-white border-2 border-green-400'
          }`}
        >
          <div className="flex items-center justify-center gap-3">
            {isArmed ? (
              <>
                <ShieldAlert className="w-6 h-6" />
                <span>DISARM</span>
              </>
            ) : (
              <>
                <Shield className="w-6 h-6" />
                <span>ARM</span>
              </>
            )}
          </div>
        </button>
        
        <div className="mt-4 text-center">
          <span className={`text-sm font-medium ${isArmed ? 'text-red-400' : 'text-slate-500'}`}>
            {isArmed ? 'ARMED - Ready for flight' : 'DISARMED - Safe'}
          </span>
        </div>
      </div>

      {/* ARM Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md border border-slate-700 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Confirm ARM</h2>
            </div>
            
            <p className="text-slate-300 mb-6 leading-relaxed">
              Are you sure you want to ARM the quadcopter? Ensure the area is clear and all pre-flight checks are complete.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={handleConfirm}
                className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all"
              >
                Confirm ARM
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
