import React, { useState } from 'react';
import { Button } from './ui/Button';
import { ThumbsUp, ThumbsDown, Smile } from 'lucide-react';

interface Props {
  onRestart: () => void;
}

export const ScreenFeedback: React.FC<Props> = ({ onRestart }) => {
  const [feedback, setFeedback] = useState<'good' | 'ok' | 'bad' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(onRestart, 2500);
  };

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-white p-8 text-center animate-in fade-in duration-500">
         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <ThumbsUp className="w-10 h-10 text-green-600" />
         </div>
         <h2 className="text-2xl font-bold text-gray-800 mb-2">Thanks for the feedback!</h2>
         <p className="text-gray-500">Enjoy your meal. We'll improve your next recommendation.</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white px-6 py-10">
      <div className="flex-1 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">Was this recommendation helpful?</h2>

        <div className="flex gap-4 w-full justify-center mb-10">
            <button 
                onClick={() => setFeedback('good')}
                className={`flex-1 aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    feedback === 'good' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-400 hover:border-green-200'
                }`}
            >
                <ThumbsUp size={32} />
                <span className="text-xs font-bold">Loved it</span>
            </button>
            <button 
                onClick={() => setFeedback('ok')}
                className={`flex-1 aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    feedback === 'ok' ? 'border-yellow-500 bg-yellow-50 text-yellow-700' : 'border-gray-200 text-gray-400 hover:border-yellow-200'
                }`}
            >
                <Smile size={32} />
                <span className="text-xs font-bold">It's Okay</span>
            </button>
            <button 
                onClick={() => setFeedback('bad')}
                className={`flex-1 aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    feedback === 'bad' ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 text-gray-400 hover:border-red-200'
                }`}
            >
                <ThumbsDown size={32} />
                <span className="text-xs font-bold">Not for me</span>
            </button>
        </div>

        {feedback === 'bad' && (
            <div className="w-full animate-in slide-in-from-bottom-2 fade-in">
                <p className="text-sm font-semibold text-gray-700 mb-3">Tell us why:</p>
                <div className="flex flex-wrap gap-2">
                    {['Too expensive', 'Too heavy', "Didn't match craving", 'Don’t like restaurant'].map(reason => (
                        <button key={reason} className="px-3 py-1.5 rounded-full border border-gray-300 text-xs font-medium text-gray-600 hover:bg-gray-100 hover:border-gray-400">
                            {reason}
                        </button>
                    ))}
                </div>
            </div>
        )}
      </div>

      <div className="pt-4">
        {feedback && (
            <Button onClick={handleSubmit} fullWidth className="animate-in fade-in zoom-in duration-300">
                Submit Feedback
            </Button>
        )}
        <button onClick={onRestart} className="w-full text-center py-4 text-gray-400 text-xs font-semibold">
            Skip Feedback
        </button>
      </div>
    </div>
  );
};