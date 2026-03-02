import { Shield, Power, Lock } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

interface ArmButtonProps {
  isArmed: boolean;
  onToggleArm: () => void;
  canArm: boolean;
}

export function ArmButton({ isArmed, onToggleArm, canArm }: ArmButtonProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button 
          className={`
            w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg tracking-wider transition-all duration-300 shadow-lg group relative overflow-hidden
            ${isArmed 
              ? 'bg-red-500/10 text-red-500 border-2 border-red-500/50 hover:bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.2)]' 
              : 'bg-green-500 text-slate-900 border-2 border-green-400 hover:bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.4)]'
            }
            ${!canArm && !isArmed ? 'opacity-50 cursor-not-allowed grayscale' : ''}
          `}
          disabled={!canArm && !isArmed}
        >
            <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]`} />
            
            {isArmed ? (
                <>
                    <Power className="w-6 h-6 animate-pulse" />
                    <span>DISARM DRONE</span>
                </>
            ) : (
                <>
                    <Shield className="w-6 h-6" />
                    <span>ARM DRONE</span>
                </>
            )}
        </button>
      </Dialog.Trigger>
      
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 animate-in fade-in duration-200" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-2xl z-50 animate-in zoom-in-95 duration-200">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${isArmed ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                {isArmed ? <Power className="w-8 h-8" /> : <AlertTriangleIcon className="w-8 h-8" />}
            </div>
            
            <Dialog.Title className="text-xl font-bold text-white">
              {isArmed ? 'Confirm Disarm' : 'Confirm Arm'}
            </Dialog.Title>
            
            <Dialog.Description className="text-slate-400 text-sm">
              {isArmed 
                ? 'Disarming in flight will cause the drone to fall. Are you sure you want to proceed?' 
                : 'Ensure the area is clear and all safety checks are complete before arming.'}
            </Dialog.Description>

            <div className="flex gap-3 w-full mt-4">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 transition-colors font-medium">
                  Cancel
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button 
                  onClick={onToggleArm}
                  className={`flex-1 py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${isArmed ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
                >
                  {isArmed ? 'Emergency Disarm' : 'Arm Engines'}
                </button>
              </Dialog.Close>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function AlertTriangleIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
        </svg>
    )
}
