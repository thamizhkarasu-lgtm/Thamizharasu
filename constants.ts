import { Diet, Meal, Mood, UserPreferences } from './types';
import { ChefHat, Flame, CloudRain, Salad, Coffee } from 'lucide-react';

export const MOODS = [
  { id: 'comfort', label: 'Low effort / Comfort', icon: '😴', color: 'bg-blue-50 border-blue-200' },
  { id: 'tasty', label: 'Craving something tasty', icon: '😋', color: 'bg-orange-50 border-orange-200' },
  { id: 'healthy', label: 'Healthy / Light', icon: '🥗', color: 'bg-green-50 border-green-200' },
  { id: 'weather', label: 'Weather comfort food', icon: '🌧️', color: 'bg-slate-50 border-slate-200' },
  { id: 'spicy', label: 'Spicy & indulgent', icon: '🔥', color: 'bg-red-50 border-red-200' },
] as const;

export const HUNGER_LEVELS = [
  { id: 'light', label: 'Light' },
  { id: 'medium', label: 'Medium' },
  { id: 'hungry', label: 'Very Hungry' },
] as const;

export const MOCK_MEALS: Meal[] = [
  {
    id: '1',
    name: 'Chicken Chettinad with Parotta',
    restaurant: 'Anjappar',
    price: 249,
    eta: 22,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80',
    description: 'Spicy authentic Chettinad curry served with flaky parottas.',
    tags: ['Spicy', 'Indulgent', 'Heavy', 'South Indian'],
    isVeg: false,
    explanation: 'A spicy and filling meal from Anjappar, perfect for your hunger.'
  },
  {
    id: '2',
    name: 'Grilled Paneer Salad Bowl',
    restaurant: 'EatFit',
    price: 289,
    eta: 25,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
    description: 'Fresh greens, grilled paneer, and balsamic dressing.',
    tags: ['Healthy', 'Light', 'High Protein', 'Salad'],
    isVeg: true,
    explanation: 'Light, healthy, and protein-packed—exactly what you need.'
  },
  {
    id: '3',
    name: 'Butter Chicken & Naan Combo',
    restaurant: 'Punjabi Dhaba',
    price: 340,
    eta: 45,
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80',
    description: 'Creamy butter chicken paired with 2 butter naans.',
    tags: ['Indulgent', 'Creamy', 'Heavy', 'North Indian', 'Comfort', 'Tasty'],
    isVeg: false,
    explanation: 'Rich, creamy, and satisfying. The ultimate comfort food.'
  },
  {
    id: '4',
    name: 'Veggie Supreme Pizza',
    restaurant: 'Oven Story',
    price: 399,
    eta: 35,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    description: 'Loaded with bell peppers, olives, corn, and mozzarella.',
    tags: ['Tasty', 'Cheesy', 'Indulgent', 'Medium'],
    isVeg: true,
    explanation: 'Cheesy and delicious, a great pick for a tasty craving.'
  },
  {
    id: '5',
    name: 'Hot Masala Chai & Samosa',
    restaurant: 'Chai Point',
    price: 150,
    eta: 15,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=400&q=80',
    description: 'Freshly brewed masala chai with 2 crispy samosas.',
    tags: ['Comfort', 'Snack', 'Light', 'Weather', 'Warm'],
    isVeg: true,
    explanation: 'Perfect light snack to warm you up in this weather.'
  },
  {
    id: '6',
    name: 'Hyderabadi Chicken Biryani',
    restaurant: 'Meghana Foods',
    price: 380,
    eta: 40,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    description: 'Aromatic basmati rice cooked with spicy chicken.',
    tags: ['Spicy', 'Popular', 'Heavy', 'Indulgent', 'Tasty'],
    isVeg: false,
    explanation: 'Spicy, heavy, and iconic. Perfect for a big appetite.'
  },
  {
    id: '7',
    name: 'Dal Khichdi',
    restaurant: 'Home Plate',
    price: 190,
    eta: 25,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80',
    description: 'Simple, comforting yellow dal and rice porridge.',
    tags: ['Comfort', 'Light', 'Healthy', 'Medium'],
    isVeg: true,
    explanation: 'Simple, homely, and comforting. Easy on the stomach.'
  },
  {
    id: '8',
    name: 'Spicy Schezwan Noodles',
    restaurant: 'Beijing Bites',
    price: 260,
    eta: 35,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80',
    description: 'Wok-tossed noodles in spicy schezwan sauce.',
    tags: ['Spicy', 'Chinese', 'Tasty', 'Medium'],
    isVeg: true,
    explanation: 'Hits the spicy spot with zesty schezwan flavors.'
  },
  {
    id: '9',
    name: 'Classic Beef Burger',
    restaurant: 'Truffles',
    price: 320,
    eta: 30,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
    description: 'Juicy patty with cheese, lettuce and tomato.',
    tags: ['Tasty', 'Indulgent', 'Heavy', 'Medium'],
    isVeg: false,
    explanation: 'Juicy and filling, perfect for a tasty indulgence.'
  },
  {
    id: '10',
    name: 'Quinoa & Avocado Bowl',
    restaurant: 'FreshPress',
    price: 350,
    eta: 25,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
    description: 'Superfood bowl with quinoa, avocado and seeds.',
    tags: ['Healthy', 'Vegan', 'Light'],
    isVeg: true,
    explanation: 'Clean eating at its best. Healthy and light.'
  },
  {
    id: '11',
    name: 'Mutton Rogan Josh',
    restaurant: 'Copper Chimney',
    price: 450,
    eta: 50,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=400&q=80',
    description: 'Tender mutton slow-cooked in aromatic spices.',
    tags: ['Spicy', 'Indulgent', 'Heavy', 'North Indian'],
    isVeg: false,
    explanation: 'Rich aromatic spices for a luxurious meal.'
  },
  {
    id: '12',
    name: 'Paneer Butter Masala & Roti',
    restaurant: 'Kapoor\'s Cafe',
    price: 280,
    eta: 35,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80',
    description: 'Soft paneer cubes in rich tomato gravy with rotis.',
    tags: ['Comfort', 'Tasty', 'Medium', 'North Indian'],
    isVeg: true,
    explanation: 'A classic vegetarian favorite that never disappoints.'
  },
  {
    id: '13',
    name: 'Chicken Momos (Steam)',
    restaurant: 'Wow! Momo',
    price: 180,
    eta: 20,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1625223007374-ee50611bb380?auto=format&fit=crop&w=400&q=80',
    description: 'Steamed dumplings filled with juicy chicken.',
    tags: ['Snack', 'Light', 'Comfort', 'Weather'],
    isVeg: false,
    explanation: 'Light, warm, and comforting steamed snack.'
  },
  {
    id: '14',
    name: 'Fruit Bowl with Honey',
    restaurant: 'FitBar',
    price: 160,
    eta: 15,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1511690656952-34342d5c2895?auto=format&fit=crop&w=400&q=80',
    description: 'Seasonal cut fruits topped with organic honey.',
    tags: ['Healthy', 'Light', 'Snack', 'Vegan'],
    isVeg: true,
    explanation: 'Refreshing and ultra-light, perfect for a health kick.'
  },
  {
    id: '15',
    name: 'Andhra Chicken Curry',
    restaurant: 'Nagarjuna',
    price: 310,
    eta: 30,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80',
    description: 'Fiery chicken curry made with green chillies.',
    tags: ['Spicy', 'Heavy', 'South Indian', 'Indulgent'],
    isVeg: false,
    explanation: 'Extremely spicy and flavorful, just how you like it.'
  },
  {
    id: '16',
    name: 'Egg Biryani',
    restaurant: 'Biryani Zone',
    price: 240,
    eta: 35,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    description: 'Flavorful biryani rice served with 2 masala boiled eggs.',
    tags: ['Egg', 'Spicy', 'Heavy', 'Indian', 'Tasty'],
    isVeg: false,
    explanation: 'A protein-rich spicy treat for biryani lovers who want egg.'
  },
  {
    id: '17',
    name: 'Masala Omelette & Toast',
    restaurant: 'The Breakfast Club',
    price: 180,
    eta: 25,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=400&q=80',
    description: '3-egg fluffy omelette with onions, tomatoes and buttered toast.',
    tags: ['Egg', 'Comfort', 'Light', 'Breakfast', 'Weather'],
    isVeg: false,
    explanation: 'Perfect comfort food featuring eggs, light yet satisfying.'
  },
  {
    id: '18',
    name: 'Egg Curry & Rice',
    restaurant: 'Curry Point',
    price: 210,
    eta: 30,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80',
    description: 'Homestyle egg curry cooked in spicy onion-tomato gravy.',
    tags: ['Egg', 'Comfort', 'Spicy', 'Meal'],
    isVeg: false,
    explanation: 'Homestyle comfort for your egg craving.'
  },
  {
    id: '19',
    name: 'Boiled Egg & Sprout Salad',
    restaurant: 'Healthy Bites',
    price: 220,
    eta: 20,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
    description: 'Protein packed salad with boiled eggs and sprouts.',
    tags: ['Egg', 'Healthy', 'Light', 'Salad'],
    isVeg: false,
    explanation: 'High protein and healthy, perfect for a light meal.'
  }
];

const applyFilters = (meals: Meal[], prefs: UserPreferences) => {
    let filtered = meals;

    // 1. Diet Filter
    if (prefs.diet === 'veg') {
        filtered = filtered.filter(m => m.isVeg);
    } else if (prefs.diet === 'non-veg') {
        // Technically non-veg includes egg, but usually implies meat.
        // We exclude pure veg items.
        filtered = filtered.filter(m => !m.isVeg);
    } else if (prefs.diet === 'egg') {
         // Specifically filter for items containing Egg
         // We assume items tagged 'Egg' are what user wants.
         filtered = filtered.filter(m => m.tags.includes('Egg'));
    }

    // 2. Budget Filter (Max Budget)
    filtered = filtered.filter(m => m.price <= prefs.budgetRange[1]);

    // 3. Delivery Speed Filter
    if (prefs.delivery === 'fastest') {
        filtered = filtered.filter(m => m.eta <= 30);
    }

    // 4. Mood Filter (Tag matching)
    if (prefs.mood) {
        const moodTags: Record<string, string[]> = {
            'comfort': ['Comfort', 'Indulgent', 'Warm', 'Creamy', 'Breakfast'],
            'tasty': ['Tasty', 'Indulgent', 'Cheesy', 'Chinese', 'North Indian', 'South Indian', 'Indian'],
            'healthy': ['Healthy', 'Light', 'Salad', 'Vegan', 'High Protein'],
            'weather': ['Comfort', 'Snack', 'Warm', 'Soup', 'Tea', 'Weather'],
            'spicy': ['Spicy', 'Biryani', 'Andhra', 'Mexican']
        };
        const tagsToMatch = moodTags[prefs.mood] || [];
        
        // Ensure at least one tag matches
        const moodMatches = filtered.filter(m => m.tags.some(t => tagsToMatch.includes(t)));
        if (moodMatches.length > 0) {
            filtered = moodMatches;
        }
    }

    // 5. Hunger Filter
    if (prefs.hunger) {
        if (prefs.hunger === 'light') {
             // Prefer items with 'Light', 'Snack' tags or lower price
             const lightMatches = filtered.filter(m => m.tags.includes('Light') || m.tags.includes('Snack') || m.price < 200);
             if (lightMatches.length > 0) filtered = lightMatches;
        } else if (prefs.hunger === 'hungry') {
             // Prefer items with 'Heavy', 'Meal' tags or higher price
             const heavyMatches = filtered.filter(m => m.tags.includes('Heavy') || m.tags.includes('Meal') || m.price > 250);
             if (heavyMatches.length > 0) filtered = heavyMatches;
        }
        // 'medium' takes whatever is left available
    }

    return filtered;
};

// Simulated AI Logic
export const getRecommendation = (prefs: UserPreferences, seed: number = 0): Meal => {
  let filtered = applyFilters(MOCK_MEALS, prefs);
  
  // Fallback 1: Relax delivery
  if (filtered.length === 0) {
      const relaxedPrefs = { ...prefs, delivery: 'any' as const };
      filtered = applyFilters(MOCK_MEALS, relaxedPrefs);
  }
  
  // Fallback 2: Relax budget
  if (filtered.length === 0) {
      const relaxedPrefs = { ...prefs, delivery: 'any' as const, budgetRange: [100, 1000] as [number, number] };
      filtered = applyFilters(MOCK_MEALS, relaxedPrefs);
  }
  
  // Fallback 3: Relax hunger
  if (filtered.length === 0) {
      const relaxedPrefs = { ...prefs, delivery: 'any' as const, budgetRange: [100, 1000] as [number, number], hunger: null };
      filtered = applyFilters(MOCK_MEALS, relaxedPrefs);
  }

  // Fallback 4: Critical Fallback for Diet (Match diet strictly at least)
  if (filtered.length === 0) {
      if (prefs.diet === 'egg') {
          filtered = MOCK_MEALS.filter(m => m.tags.includes('Egg'));
      } else if (prefs.diet === 'veg') {
          filtered = MOCK_MEALS.filter(m => m.isVeg);
      } else {
          filtered = MOCK_MEALS.filter(m => !m.isVeg);
      }
  }
  
  // Safe fallback if still zero
  if (filtered.length === 0) filtered = MOCK_MEALS;

  const index = seed % filtered.length;
  return filtered[index];
};

export const getAlternatives = (primaryId: string, prefs: UserPreferences, seed: number = 0): Meal[] => {
  // Use same strict filtering for alternatives
  let filtered = applyFilters(MOCK_MEALS, prefs);
  
  // Exclude the primary recommendation
  filtered = filtered.filter(m => m.id !== primaryId);
  
  // Fallback logic (match primary recommendation relaxed logic)
  if (filtered.length < 2) {
      const relaxedPrefs = { ...prefs, delivery: 'any' as const, budgetRange: [100, 1000] as [number, number], hunger: null };
      let relaxed = applyFilters(MOCK_MEALS, relaxedPrefs).filter(m => m.id !== primaryId);
      
      const existingIds = new Set(filtered.map(f => f.id));
      relaxed.forEach(r => {
          if (!existingIds.has(r.id)) filtered.push(r);
      });
  }
  
  // Critical Diet Fallback for alternatives
  if (filtered.length === 0) {
      if (prefs.diet === 'egg') {
          filtered = MOCK_MEALS.filter(m => m.id !== primaryId && m.tags.includes('Egg'));
      } else if (prefs.diet === 'veg') {
          filtered = MOCK_MEALS.filter(m => m.id !== primaryId && m.isVeg);
      } else {
          filtered = MOCK_MEALS.filter(m => m.id !== primaryId && !m.isVeg);
      }
  }

  const start = (seed + 1) % filtered.length;
  const arr = [...filtered.slice(start), ...filtered.slice(0, start)];
  
  return arr.slice(0, 2);
};