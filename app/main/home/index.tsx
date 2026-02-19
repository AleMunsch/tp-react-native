import { Link } from 'expo-router'
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native'
import { getMealTotalCalories, Meal } from '../../lib/models'
import { useMeals } from '../../lib/meals-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'

function renderMealCard(meal: Meal) {
  const totalCalories = getMealTotalCalories(meal)

  return (
    <Link key={meal.id} href={`/main/home/${meal.id}`} asChild>
      <Pressable style={styles.mealCard}>
        <View>
          <Text style={styles.mealName}>{meal.name}</Text>
          <Text style={styles.mealDate}>{meal.date}</Text>
        </View>
        <View style={styles.mealRight}>
          <Text style={styles.mealCalories}>{Math.round(totalCalories)} kcal</Text>
          <Text style={styles.mealItems}>{meal.foods.length} aliments</Text>
        </View>
      </Pressable>
    </Link>
  )
}

export default function Page() {
  const { meals } = useMeals()

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.headerTitle}>Mes repas</Text>

      <ScrollView contentContainerStyle={styles.container}>
        {meals.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={38} color="#BDBDBD" />
            <Text style={styles.emptyTitle}>Aucun repas enregistre</Text>
            <Text style={styles.emptySubtitle}>Commencez par ajouter un repas !</Text>
          </View>
        ) : (
          meals.map(renderMealCard)
        )}
      </ScrollView>

      <Link href="/main/add" asChild>
        <Pressable style={styles.fabButton}>
          <Ionicons name="add" size={22} color="#FFFFFF" />
        </Pressable>
      </Link>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  headerTitle: {
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  container: {
    flexGrow: 1,
    padding: 20,
    gap: 10,
  },
  mealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealName: {
    fontWeight: '800',
    fontSize: 15,
  },
  mealDate: {
    marginTop: 2,
    fontSize: 12,
    color: '#9E9E9E',
  },
  mealRight: {
    alignItems: 'flex-end',
  },
  mealCalories: {
    color: '#4CAF50',
    fontWeight: '800',
    fontSize: 14,
  },
  mealItems: {
    color: '#9E9E9E',
    fontSize: 12,
    marginTop: 2,
  },
  emptyState: {
    flex: 1,
    minHeight: 320,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    marginTop: 10,
    fontWeight: '700',
    color: '#7A7A7A',
  },
  emptySubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: '#A0A0A0',
  },
  fabButton: {
    position: 'absolute',
    right: 18,
    bottom: 22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
})