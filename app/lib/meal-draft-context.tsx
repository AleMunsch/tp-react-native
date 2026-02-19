import { createContext, useContext, useMemo, useState } from 'react'
import { Food, MealName } from './models'
import { FoodProduct } from './open-food-facts'

const defaultMeal: MealName = 'Petit-dejeuner'

type MealDraftContextValue = {
  selectedMeal: MealName
  foods: Food[]
  setSelectedMeal: (meal: MealName) => void
  addFoodFromProduct: (product: FoodProduct) => void
  removeFoodFromMealDraft: (foodId: string) => void
  resetMealDraft: () => void
}

const MealDraftContext = createContext<MealDraftContextValue | undefined>(undefined)

export function MealDraftProvider({ children }: { children: React.ReactNode }) {
  const [selectedMeal, setSelectedMeal] = useState<MealName>(defaultMeal)
  const [foods, setFoods] = useState<Food[]>([])

  const addFoodFromProduct = (product: FoodProduct) => {
    setFoods((prev) => {
      if (prev.some((food) => food.id === product.code)) {
        return prev
      }

      const newFood: Food = {
        id: product.code,
        name: product.name,
        brand: product.brands,
        imageUrl: product.imageUrl,
        nutriscore: product.nutriscoreGrade,
        calories: product.nutriments.energyKcal100g ?? 0,
        proteins: product.nutriments.proteins100g ?? 0,
        carbs: product.nutriments.carbohydrates100g ?? 0,
        fats: product.nutriments.fat100g ?? 0,
      }

      return [...prev, newFood]
    })
  }

  const removeFoodFromMealDraft = (foodId: string) => {
    setFoods((prev) => prev.filter((food) => food.id !== foodId))
  }

  const resetMealDraft = () => {
    setFoods([])
    setSelectedMeal(defaultMeal)
  }

  const value = useMemo(
    () => ({
      selectedMeal,
      foods,
      setSelectedMeal,
      addFoodFromProduct,
      removeFoodFromMealDraft,
      resetMealDraft,
    }),
    [selectedMeal, foods]
  )

  return <MealDraftContext.Provider value={value}>{children}</MealDraftContext.Provider>
}

export function useMealDraft() {
  const context = useContext(MealDraftContext)
  if (!context) {
    throw new Error('useMealDraft must be used within MealDraftProvider')
  }

  return context
}
