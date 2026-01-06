import React from 'react';
import { Button } from './ui/Button';
import { MOODS, HUNGER_LEVELS } from '../constants';
import { Mood, HungerLevel } from '../types';
import { ArrowLeft } from 'lucide-react';

interface Props {
  selectedMood: Mood | null;
  selectedHunger: HungerLevel | null;
  onMoodSelect: (mood: Mood) => void;
  onHungerSelect: (hunger: HungerLevel) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ScreenMood: React.FC<Props> = ({ 
  selectedMood, 
  selectedHunger, 
  onMoodSelect, 
  onHungerSelect, 
  onNext,
  onBack
}) => {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <div className="flex-1">
            <div className="h-1 bg-gray-100 rounded-full w-full mb-1">
                <div className="h-full bg-[#FC8019] rounded-full w-1/2 transition-all duration-500"></div>
            </div>
            <p className="text-xs text-gray-400 font-medium">Step 1 of 2</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 no-scrollbar">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">What are you in the mood for?</h2>

        <div className="space-y-3 mb-8">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              onClick={() => onMoodSelect(mood.id as Mood)}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 text-left transition-all duration-200 ${
                selectedMood === mood.id 
                  ? 'border-[#FC8019] bg-orange-50 shadow-sm' 
                  : 'border-transparent bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <span className="text-2xl">{mood.icon}</span>
              <span className={`font-semibold ${selectedMood === mood.id ? 'text-[#FC8019]' : 'text-gray-700'}`}>
                {mood.label}
              </span>
            </button>
          ))}
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-4">How hungry are you?</h3>
        <div className="flex gap-3">
          {HUNGER_LEVELS.map((level) => (
            <button
              key={level.id}
              onClick={() => onHungerSelect(level.id as HungerLevel)}
              className={`flex-1 py-3 px-2 rounded-xl text-sm font-semibold border transition-all ${
                selectedHunger === level.id 
                  ? 'bg-gray-800 text-white border-gray-800 shadow-lg' 
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 border-t border-gray-100 bg-white">
        <Button 
          fullWidth 
          onClick={onNext}
          disabled={!selectedMood || !selectedHunger}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};