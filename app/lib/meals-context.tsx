import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Meal, MealName, Food } from './models'
import { sampleMeals } from './sample-meals'

type MealsContextValue = {
  meals: Meal[]
  addMeal: (mealName: MealName, foods: Food[]) => void
  removeMeal: (mealId: string) => void
}

const MealsContext = createContext<MealsContextValue | undefined>(undefined)
const STORAGE_KEY = 'tp-note.meals'

function getTodayDate(): string {
  return new Date().toISOString().slice(0, 10)
}

export function MealsProvider({ children }: { children: React.ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    let isActive = true

    const loadMeals = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY)

        if (!isActive) {
          return
        }

        if (stored) {
          const parsed = JSON.parse(stored) as Meal[]
          setMeals(parsed)
        } else {
          setMeals(sampleMeals)
        }
      } catch {
        if (isActive) {
          setMeals(sampleMeals)
        }
      } finally {
        if (isActive) {
          setIsHydrated(true)
        }
      }
    }

    loadMeals()

    return () => {
      isActive = false
    }
  }, [])

  useEffect(() => {
    if (!isHydrated) {
      return
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(meals)).catch(() => undefined)
  }, [meals, isHydrated])

  const addMeal = (mealName: MealName, foods: Food[]) => {
    const newMeal: Meal = {
      id: `meal-${Date.now()}`,
      name: mealName,
      date: getTodayDate(),
      foods,
    }

    setMeals((prev) => [newMeal, ...prev])
  }

  const removeMeal = (mealId: string) => {
    setMeals((prev) => prev.filter((meal) => meal.id !== mealId))
  }

  const value = useMemo(
    () => ({
      meals,
      addMeal,
      removeMeal,
    }),
    [meals]
  )

  return <MealsContext.Provider value={value}>{children}</MealsContext.Provider>
}

export function useMeals() {
  const context = useContext(MealsContext)
  if (!context) {
    throw new Error('useMeals must be used within MealsProvider')
  }

  return context
}
