'use client';

import { AlertCircle, ShieldAlert, CreditCard, Clock, Info } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SuspensionNotice() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-6 bg-[#030303] text-white overflow-hidden relative font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-900/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          {/* Header Accent */}
          <div className="h-1.5 w-full bg-gradient-to-r from-red-500 via-orange-500 to-red-500 bg-[length:200%_auto] animate-gradient-x" />

          <div className="p-8 md:p-14 space-y-10">
            {/* Warning Icon & Status */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full animate-ping" />
                <div className="relative bg-red-500/10 border border-red-500/20 p-5 rounded-2xl">
                  <ShieldAlert className="w-12 h-12 text-red-500" />
                </div>
              </div>
              <div className="px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20">
                <span className="text-xs font-bold tracking-[0.2em] text-red-500 uppercase">System Suspended</span>
              </div>
            </div>

            {/* Typography Section */}
            <div className="text-center space-y-4">
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 leading-tight">
                PAYMENT OVERDUE
              </h1>
              <p className="text-lg md:text-xl text-white/40 font-light max-w-md mx-auto leading-relaxed">
                Your cloud infrastructure has been restricted due to an outstanding balance.
              </p>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3 transition-colors hover:bg-white/[0.05]">
                <div className="flex items-center space-x-3 text-red-400">
                  <CreditCard className="w-5 h-5" />
                  <h3 className="font-semibold">Reason</h3>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">
                  Non-payment of cloud hosting fees. All services are temporarily offline.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3 transition-colors hover:bg-white/[0.05]">
                <div className="flex items-center space-x-3 text-orange-400">
                  <Clock className="w-5 h-5" />
                  <h3 className="font-semibold">Action Required</h3>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">
                  Clear the outstanding amount to restore full access immediately.
                </p>
              </div>
            </div>

            {/* System Status Message */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-start space-x-4 p-6 rounded-2xl bg-black border border-white/10">
                <Info className="w-6 h-6 text-white/40 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="text-sm text-white/80 leading-relaxed font-medium">
                    "This system is unavailable for all users, including employees and customers. Please contact the administrator to resolve this issue."
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-white/30">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Error Code: 402_PAYMENT_REQUIRED</span>
              </div>
              <p className="text-[11px] text-white/20 uppercase tracking-widest font-medium">
                Infrastructure Health: CRITICAL
              </p>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-8 flex justify-center space-x-8 opacity-20">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white to-transparent" />
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>
      </div>

      <style jsx global>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 3s linear infinite;
        }
      `}</style>
    </main>
  );
}

