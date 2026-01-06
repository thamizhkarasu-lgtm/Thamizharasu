export type Mood = 'comfort' | 'tasty' | 'healthy' | 'weather' | 'spicy';
export type HungerLevel = 'light' | 'medium' | 'hungry';
export type Diet = 'veg' | 'non-veg' | 'egg';
export type DeliverySpeed = 'fastest' | 'normal' | 'any';

export interface UserPreferences {
  mood: Mood | null;
  hunger: HungerLevel | null;
  diet: Diet;
  budgetRange: [number, number];
  delivery: DeliverySpeed;
}

export interface Meal {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  eta: number;
  rating: number;
  image: string;
  description: string;
  tags: string[];
  isVeg: boolean;
  explanation: string;
}

export enum ScreenState {
  HOME = 0,
  MOOD = 1,
  PREFERENCES = 2,
  LOADING = 3,
  RESULT = 4,
  ALTERNATIVES = 5,
  CART = 6,
  FEEDBACK = 7
}