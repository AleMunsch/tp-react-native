import { useLocalSearchParams } from 'expo-router'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useMeals } from '../../../../lib/meals-context'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function FoodDetailsScreen() {
  const { mealId, foodId } = useLocalSearchParams<{ mealId?: string; foodId?: string }>()
  const { meals } = useMeals()

  const meal = mealId ? meals.find((item) => item.id === mealId) : undefined
  const food = meal?.foods.find((item) => item.id === foodId)

  if (!meal || !food) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Aliment non trouve.</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{food.name}</Text>
        {food.brand ? <Text style={styles.subtitle}>Marque: {food.brand}</Text> : null}
        <Text style={styles.subtitle}>Repas: {meal.name}</Text>
        <Text style={styles.subtitle}>Date: {meal.date}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Valeurs pour 100g</Text>
          <Text>Calories: {food.calories} kcal</Text>
          <Text>Proteines: {food.proteins} g</Text>
          <Text>Glucides: {food.carbs} g</Text>
          <Text>Lipides: {food.fats} g</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    padding: 20,
    gap: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  cardTitle: {
    fontWeight: '700',
    fontSize: 16,
  },
  error: {
    fontWeight: '700',
    textAlign: 'center',
  },
})
