import React, { useState, useMemo } from 'react';
import { ScreenState, UserPreferences, Meal } from './types';
import { getRecommendation, getAlternatives } from './constants';
import { ScreenHome } from './components/ScreenHome';
import { ScreenMood } from './components/ScreenMood';
import { ScreenPreferences } from './components/ScreenPreferences';
import { ScreenLoading } from './components/ScreenLoading';
import { ScreenResult } from './components/ScreenResult';
import { ScreenAlternatives } from './components/ScreenAlternatives';
import { ScreenCart } from './components/ScreenCart';
import { ScreenFeedback } from './components/ScreenFeedback';
import { AnimatePresence, motion } from 'framer-motion';

// Defined outside to prevent re-creation on render and ensure proper type inference for children
const ScreenWrapper: React.FC<{ children: React.ReactNode; keyName: string }> = ({ children, keyName }) => (
  <motion.div
    key={keyName}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="h-full w-full"
  >
    {children}
  </motion.div>
);

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>(ScreenState.HOME);
  const [seed, setSeed] = useState(0); // For regeneration logic
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null); // Track selected meal for cart
  const [preferences, setPreferences] = useState<UserPreferences>({
    mood: null,
    hunger: null,
    diet: 'veg',
    budgetRange: [150, 400],
    delivery: 'normal'
  });

  // Simulated AI Result
  const recommendation = useMemo(() => {
    return getRecommendation(preferences, seed);
  }, [preferences, seed]);

  const alternatives = useMemo(() => {
    return getAlternatives(recommendation.id, preferences, seed);
  }, [recommendation.id, preferences, seed]);

  const updatePreference = (key: keyof UserPreferences, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    setScreen(prev => prev + 1);
  };
  
  const handleBack = () => {
    if (screen === ScreenState.RESULT) {
        setScreen(ScreenState.PREFERENCES);
    } else if (screen === ScreenState.CART) {
        setScreen(ScreenState.RESULT);
    } else if (screen > 0) {
        setScreen(prev => prev - 1);
    }
  };

  const goToAlternatives = () => setScreen(ScreenState.ALTERNATIVES);
  
  const handleOrder = (meal: Meal) => {
      setSelectedMeal(meal);
      setScreen(ScreenState.CART);
  };
  
  const goToFeedback = () => setScreen(ScreenState.FEEDBACK);
  
  const handleRegenerate = () => {
    setSeed(prev => prev + 1);
  };

  const restart = () => {
    setPreferences({
        mood: null,
        hunger: null,
        diet: 'veg',
        budgetRange: [150, 400],
        delivery: 'normal'
    });
    setSeed(0);
    setSelectedMeal(null);
    setScreen(ScreenState.HOME);
  };

  return (
    <div className="w-full h-full bg-white sm:rounded-3xl overflow-hidden relative">
      <AnimatePresence mode='wait'>
        {screen === ScreenState.HOME && (
          <ScreenWrapper keyName="home">
            <ScreenHome onStart={handleNext} />
          </ScreenWrapper>
        )}

        {screen === ScreenState.MOOD && (
          <ScreenWrapper keyName="mood">
            <ScreenMood 
              selectedMood={preferences.mood}
              selectedHunger={preferences.hunger}
              onMoodSelect={(m) => updatePreference('mood', m)}
              onHungerSelect={(h) => updatePreference('hunger', h)}
              onNext={handleNext}
              onBack={handleBack}
            />
          </ScreenWrapper>
        )}

        {screen === ScreenState.PREFERENCES && (
          <ScreenWrapper keyName="preferences">
             <ScreenPreferences
                preferences={preferences}
                onUpdate={updatePreference}
                onNext={handleNext}
                onBack={handleBack}
             />
          </ScreenWrapper>
        )}

        {screen === ScreenState.LOADING && (
          <ScreenWrapper keyName="loading">
            <ScreenLoading onComplete={handleNext} />
          </ScreenWrapper>
        )}

        {screen === ScreenState.RESULT && (
           <ScreenWrapper keyName="result">
             <ScreenResult 
                meal={recommendation}
                onOrder={handleOrder}
                onAlternatives={goToAlternatives}
                onBack={handleBack}
             />
           </ScreenWrapper>
        )}

        {screen === ScreenState.ALTERNATIVES && (
            <ScreenWrapper keyName="alternatives">
                <ScreenAlternatives
                    alternatives={alternatives}
                    onOrder={handleOrder}
                    onRegenerate={handleRegenerate}
                    onBack={handleBack}
                />
            </ScreenWrapper>
        )}

        {screen === ScreenState.CART && (
            <ScreenWrapper keyName="cart">
                <ScreenCart
                    meal={selectedMeal || recommendation}
                    onPay={goToFeedback}
                    onBack={handleBack}
                />
            </ScreenWrapper>
        )}

        {screen === ScreenState.FEEDBACK && (
            <ScreenWrapper keyName="feedback">
                <ScreenFeedback onRestart={restart} />
            </ScreenWrapper>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;