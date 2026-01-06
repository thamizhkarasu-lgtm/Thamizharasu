import React from 'react';
import { Button } from './ui/Button';
import { Diet, DeliverySpeed, UserPreferences } from '../types';
import { ArrowLeft, Clock, Zap, Bike } from 'lucide-react';

interface Props {
  preferences: UserPreferences;
  onUpdate: (key: keyof UserPreferences, value: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ScreenPreferences: React.FC<Props> = ({
  preferences,
  onUpdate,
  onNext,
  onBack
}) => {
  
  const diets: {id: Diet, label: string}[] = [
    { id: 'veg', label: 'Veg' },
    { id: 'non-veg', label: 'Non-Veg' },
    { id: 'egg', label: 'Egg' },
  ];

  const deliveryOptions: {id: DeliverySpeed, label: string, icon: React.ReactNode}[] = [
    { id: 'fastest', label: 'Fastest', icon: <Zap size={16} className="text-yellow-500 fill-yellow-500" /> },
    { id: 'normal', label: 'Normal', icon: <Bike size={16} /> },
    { id: 'any', label: "Don't care", icon: <Clock size={16} /> },
  ];

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    onUpdate('budgetRange', [100, value]);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <div className="flex-1">
            <div className="h-1 bg-gray-100 rounded-full w-full mb-1">
                <div className="h-full bg-[#FC8019] rounded-full w-full transition-all duration-500"></div>
            </div>
            <p className="text-xs text-gray-400 font-medium">Step 2 of 2</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Any preferences for today?</h2>

        {/* Diet */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Dietary Preference</label>
          <div className="grid grid-cols-3 gap-3">
            {diets.map((d) => (
              <button
                key={d.id}
                onClick={() => onUpdate('diet', d.id)}
                className={`py-3 rounded-xl border font-semibold text-sm transition-all ${
                  preferences.diet === d.id
                    ? 'border-green-600 bg-green-50 text-green-700 ring-1 ring-green-600'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                {d.id === 'veg' && '🟢 '}
                {d.id === 'non-veg' && '🔴 '}
                {d.id === 'egg' && '🟡 '}
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
             <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Max Budget</label>
             <span className="text-sm font-semibold text-[#FC8019]">₹{preferences.budgetRange[1]}</span>
          </div>
          <div className="px-2">
            <input 
              type="range" 
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FC8019]"
              min="150" 
              max="1000"
              step="50"
              value={preferences.budgetRange[1]}
              onChange={handleBudgetChange}
            />
            <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
                <span>₹150</span>
                <span>₹1000+</span>
            </div>
          </div>
        </div>

        {/* Delivery */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Delivery Speed</label>
          <div className="space-y-3">
             {deliveryOptions.map((opt) => (
                 <button
                    key={opt.id}
                    onClick={() => onUpdate('delivery', opt.id)}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                        preferences.delivery === opt.id
                        ? 'border-[#FC8019] bg-orange-50/50 shadow-sm'
                        : 'border-gray-100 bg-white'
                    }`}
                 >
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${preferences.delivery === opt.id ? 'bg-white' : 'bg-gray-100'}`}>
                            {opt.icon}
                        </div>
                        <span className={`font-medium ${preferences.delivery === opt.id ? 'text-gray-900' : 'text-gray-600'}`}>
                            {opt.label}
                        </span>
                    </div>
                    {preferences.delivery === opt.id && (
                        <div className="w-4 h-4 rounded-full bg-[#FC8019] border-2 border-white ring-1 ring-[#FC8019]"></div>
                    )}
                 </button>
             ))}
          </div>
        </div>
      </div>

      <div className="p-5 border-t border-gray-100 bg-white">
        <Button fullWidth onClick={onNext}>
          Find My Meal
        </Button>
      </div>
    </div>
  );
};