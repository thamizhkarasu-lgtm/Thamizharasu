import React, { useState } from 'react';
import { Meal } from '../types';
import { Button } from './ui/Button';
import { Star, Clock, RefreshCw } from 'lucide-react';

interface Props {
  alternatives: Meal[];
  onOrder: (meal: Meal) => void;
  onRegenerate: () => void;
  onBack: () => void;
}

export const ScreenAlternatives: React.FC<Props> = ({ alternatives, onOrder, onRegenerate, onBack }) => {
  const [loading, setLoading] = useState(false);

  const handleRegenerate = () => {
    setLoading(true);
    setTimeout(() => {
        onRegenerate();
        setLoading(false);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="px-5 pt-8 pb-4">
        <button onClick={onBack} className="text-sm font-semibold text-gray-500 mb-4 block hover:text-gray-800">
             &larr; Back to recommendation
        </button>
        <h2 className="text-2xl font-bold text-gray-800 leading-tight">Other good options, <br/> just in case.</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-4 no-scrollbar">
        {alternatives.map((meal) => (
            <div 
                key={meal.id}
                className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 transition-transform"
            >
                <div className="flex gap-4">
                    <img src={meal.image} className="w-24 h-24 rounded-xl object-cover shrink-0 bg-gray-100" />
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div>
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-gray-800 text-sm line-clamp-2 leading-tight">{meal.name}</h3>
                                <div className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-600 flex items-center gap-0.5 shrink-0 ml-2">
                                    <Star size={8} fill="currentColor" /> {meal.rating}
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{meal.restaurant}</p>
                        </div>
                        
                        <div className="flex justify-between items-end mt-2">
                             <div className="flex flex-col">
                                 <span className="block text-sm font-bold text-gray-900">₹{meal.price}</span>
                                 <div className="flex gap-1 mt-1">
                                    {meal.tags.slice(0, 1).map(tag => (
                                        <span key={tag} className="text-[9px] font-bold px-1.5 py-0.5 bg-orange-50 text-orange-700 rounded-md">
                                            {tag}
                                        </span>
                                    ))}
                                 </div>
                             </div>
                             
                             <button 
                                onClick={() => onOrder(meal)}
                                className="bg-white border border-green-600 text-green-600 text-xs font-bold px-4 py-1.5 rounded-lg shadow-sm active:scale-95 transition-all hover:bg-green-50"
                             >
                                ADD
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>

      <div className="p-5 text-center">
         <button 
            onClick={handleRegenerate}
            disabled={loading}
            className="inline-flex items-center gap-2 text-[#FC8019] font-bold text-sm py-2 px-4 rounded-full hover:bg-orange-50 transition-colors"
         >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Thinking...' : 'Regenerate Suggestions'}
         </button>
      </div>
    </div>
  );
};