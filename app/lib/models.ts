export type Food = {
  id: string
  name: string
  brand?: string
  imageUrl?: string
  nutriscore?: string
  calories: number
  proteins: number
  carbs: number
  fats: number
}

export type MealName = 'Petit-dejeuner' | 'Dejeuner' | 'Diner' | 'Snack'

export type Meal = {
  id: string
  name: MealName
  date: string
  foods: Food[]
}

export function getMealTotalCalories(meal: Meal): number {
  return meal.foods.reduce((total, food) => total + food.calories, 0)
}

export function getMealTotals(meal: Meal) {
  return meal.foods.reduce(
    (totals, food) => {
      return {
        calories: totals.calories + food.calories,
        proteins: totals.proteins + food.proteins,
        carbs: totals.carbs + food.carbs,
        fats: totals.fats + food.fats,
      }
    },
    { calories: 0, proteins: 0, carbs: 0, fats: 0 }
  )
}
