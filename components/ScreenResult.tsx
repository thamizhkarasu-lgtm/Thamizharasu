import React, { useState } from 'react';
import { Meal } from '../types';
import { Button } from './ui/Button';
import { Star, Clock, Info, CheckCircle, ArrowLeft } from 'lucide-react';

interface Props {
  meal: Meal;
  onOrder: (meal: Meal) => void;
  onAlternatives: () => void;
  onBack: () => void;
}

export const ScreenResult: React.FC<Props> = ({ meal, onOrder, onAlternatives, onBack }) => {
  return (
    <div className="h-full flex flex-col bg-gray-50 relative">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white pt-6 pb-20 px-5 rounded-b-[2.5rem] shadow-xl relative z-0">
         <button onClick={onBack} className="absolute top-6 left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
            <ArrowLeft size={20} className="text-white" />
         </button>
         <div className="flex items-center gap-2 mb-2 opacity-90 mt-6">
            <div className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle size={10} /> MATCH
            </div>
            <span className="text-sm font-medium text-gray-300">Perfect for you today</span>
         </div>
         <h1 className="text-2xl font-bold leading-tight">We found a match! <span className="text-2xl">👌</span></h1>
      </div>

      <div className="flex-1 px-5 -mt-12 relative z-10 flex flex-col overflow-y-auto no-scrollbar">
        {/* Main Card */}
        <div className="bg-white rounded-3xl p-4 shadow-xl shadow-gray-200/50 mb-6">
            <div className="relative mb-4">
                <img 
                    src={meal.image} 
                    alt={meal.name} 
                    className="w-full h-48 object-cover rounded-2xl shadow-sm"
                />
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold shadow-sm flex items-center gap-1">
                    <Clock size={12} className="text-green-600" />
                    {meal.eta} mins
                </div>
            </div>

            <div className="flex justify-between items-start mb-2">
                <div>
                    <h2 className="text-xl font-extrabold text-gray-800 leading-tight mb-1">{meal.name}</h2>
                    <p className="text-gray-500 font-medium text-sm">{meal.restaurant}</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-lg font-bold text-gray-800">₹{meal.price}</span>
                    <div className="flex items-center gap-1 bg-green-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-green-700">
                        <Star size={8} fill="currentColor" /> {meal.rating}
                    </div>
                </div>
            </div>

            <hr className="my-4 border-dashed border-gray-200" />

            {/* AI Explanation */}
            <div className="bg-blue-50 rounded-xl p-3 flex gap-3 items-start">
                <Info className="text-blue-600 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-blue-800 leading-relaxed font-medium">
                    {meal.explanation}
                </p>
            </div>
        </div>
      </div>

      <div className="p-5 bg-white border-t border-gray-100 pb-8">
        <Button onClick={() => onOrder(meal)} fullWidth className="mb-3 text-lg py-4 shadow-orange-200/50">
            Order Now
        </Button>
        <Button onClick={onAlternatives} variant="ghost" fullWidth className="text-gray-500 font-semibold text-sm">
            Show me something else
        </Button>
      </div>
    </div>
  );
};