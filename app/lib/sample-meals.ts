import { Food, Meal } from './models'

const breakfastFoods: Food[] = [
  {
    id: '3274080005003',
    name: 'Yaourt nature',
    brand: 'Marque X',
    calories: 58,
    proteins: 4.0,
    carbs: 3.6,
    fats: 3.2,
  },
  {
    id: '3250390921687',
    name: 'Pain complet',
    brand: 'Boulangerie',
    calories: 247,
    proteins: 8.9,
    carbs: 41.0,
    fats: 3.5,
  },
]

const lunchFoods: Food[] = [
  {
    id: '3017620422003',
    name: 'Pates',
    brand: 'Marque Y',
    calories: 150,
    proteins: 5.5,
    carbs: 30.0,
    fats: 1.2,
  },
  {
    id: '7622210449283',
    name: 'Poulet grille',
    brand: 'Marque Z',
    calories: 210,
    proteins: 26.0,
    carbs: 0.0,
    fats: 11.0,
  },
]

const snackFoods: Food[] = [
  {
    id: '3168930008959',
    name: 'Barre cereales',
    brand: 'Marque S',
    calories: 110,
    proteins: 2.0,
    carbs: 18.0,
    fats: 3.8,
  },
]

export const sampleMeals: Meal[] = [
  {
    id: 'meal-1',
    name: 'Petit-dejeuner',
    date: '2026-02-19',
    foods: breakfastFoods,
  },
  {
    id: 'meal-2',
    name: 'Dejeuner',
    date: '2026-02-19',
    foods: lunchFoods,
  },
  {
    id: 'meal-3',
    name: 'Snack',
    date: '2026-02-19',
    foods: snackFoods,
  },
]

export function getMealById(mealId: string): Meal | undefined {
  return sampleMeals.find((meal) => meal.id === mealId)
}
