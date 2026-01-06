import React, { useEffect, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

export const ScreenLoading: React.FC<Props> = ({ onComplete }) => {
  const [textIndex, setTextIndex] = useState(0);
  
  const loadingTexts = [
    "Checking your past orders...",
    "Matching with today's weather...",
    "Finding best value meals nearby...",
    "Almost there..."
  ];

  useEffect(() => {
    // Rotate text every 800ms
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1200);

    // Complete after 3.5 seconds
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 3600);

    return () => {
      clearInterval(textInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete, loadingTexts.length]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-white px-8 text-center relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-20%] w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] left-[-20%] w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8">
            <div className="absolute inset-0 bg-[#FC8019] blur-xl opacity-20 rounded-full animate-pulse"></div>
            <div className="relative bg-white p-4 rounded-full shadow-lg border border-orange-100">
                <Loader2 className="w-12 h-12 text-[#FC8019] animate-spin" />
            </div>
            <div className="absolute -top-2 -right-2">
                <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-bounce" />
            </div>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-2 h-16 flex items-center justify-center transition-all duration-300 transform">
            {loadingTexts[textIndex]}
        </h2>
        
        <p className="text-sm text-gray-400">Powered by Swiggy AI</p>
      </div>
    </div>
  );
};