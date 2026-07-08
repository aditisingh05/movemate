import React from 'react';
import { Loader2, Bus, Luggage, Truck } from 'lucide-react';

const LoadingPage = ({
  message = "Please wait, we're loading things for you...",
}) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-800 overflow-hidden relative">
      
      {/* Animated Floating Icons */}
      <div className="absolute top-10 left-10 animate-float-slow opacity-30">
        <Bus className="w-10 h-10 text-blue-400" />
      </div>
      <div className="absolute top-1/4 right-10 animate-float-fast opacity-40">
        <Truck className="w-12 h-12 text-blue-500" />
      </div>
      <div className="absolute bottom-20 left-1/4 animate-bounce-slow opacity-50">
        <Luggage className="w-10 h-10 text-blue-600" />
      </div>

      {/* Main Animated Card */}
      <div className="flex flex-col items-center gap-6 p-10 rounded-3xl bg-white/80 backdrop-blur-md border border-white z-10 shadow-xl animate-fade-in-scale relative">
        
        {/* Glowing border effect */}
        <div className="absolute inset-0 rounded-3xl border-[2px] border-blue-300/20 animate-glow z-[-1]" />

        <div className="relative">
          <div className="absolute w-20 h-20 rounded-full bg-blue-300/30 animate-pulse z-[-1] top-[-8px] left-[-8px]" />
          <Loader2 className="animate-spin w-16 h-16 text-blue-600 drop-shadow-xl" />
        </div>

        <h1 className="text-3xl font-bold text-blue-700 tracking-wide">
          MoveMate is Loading...
        </h1>

        <p className="text-md font-medium text-gray-600 text-center max-w-sm">
          {message}
        </p>

        {/* Animated Loading Dots */}
        <div className="flex gap-1 mt-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150" />
          <span className="w-2 h-2 bg-blue-300 rounded-full animate-bounce delay-300" />
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes glow {
          0% { box-shadow: 0 0 10px rgba(0, 123, 255, 0.2); }
          50% { box-shadow: 0 0 30px rgba(0, 123, 255, 0.4); }
          100% { box-shadow: 0 0 10px rgba(0, 123, 255, 0.2); }
        }
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 3s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce 4s infinite;
        }
        .animate-glow {
          animation: glow 2.5s ease-in-out infinite;
        }
        .animate-fade-in-scale {
          animation: fadeInScale 0.6s ease-out forwards;
          opacity: 0;
          transform: scale(0.95);
        }
        @keyframes fadeInScale {
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingPage;
