import { Link, useLocalSearchParams, useRouter } from 'expo-router'
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Food, getMealTotals } from '../../lib/models'
import { useMeals } from '../../lib/meals-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'

function renderFoodRow(food: Food, mealId: string) {
  return (
		<Link key={food.id} href={`/main/home/food/${mealId}/${food.id}`} asChild>
			<Pressable style={styles.foodRow}>
				<View style={styles.foodTopRow}>
					{food.imageUrl ? (
						<Image source={{ uri: food.imageUrl }} style={styles.foodImage} />
					) : (
						<View style={styles.foodImagePlaceholder}>
							<Ionicons name="image-outline" size={14} color="#9E9E9E" />
						</View>
					)}

					<View style={styles.foodMainInfo}>
						<Text style={styles.foodName}>{food.name}</Text>
						{food.brand ? <Text style={styles.foodMeta}>{food.brand}</Text> : null}
					</View>
					<Ionicons name="chevron-forward" size={16} color="#B0B0B0" />
				</View>

				<View style={styles.badgesRow}>
					<Text style={[styles.nutriBadge, styles.caloriesBadge]}>{Math.round(food.calories)} kcal</Text>
					<Text style={[styles.nutriBadge, styles.proteinsBadge]}>{food.proteins} g prot</Text>
					<Text style={[styles.nutriBadge, styles.carbsBadge]}>{food.carbs} g gluc</Text>
					<Text style={[styles.nutriBadge, styles.fatsBadge]}>{food.fats} g lip</Text>
				</View>
			</Pressable>
		</Link>
  )
}

export default function MealDetailsScreen() {
	const router = useRouter()
  const { id } = useLocalSearchParams<{ id?: string | string[] }>()
  const mealId = Array.isArray(id) ? id[0] : id

	const { meals, removeMeal } = useMeals()
	const meal = mealId ? meals.find((item) => item.id === mealId) : undefined

  if (!meal) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Repas non trouve.</Text>
      </View>
    )
  }

	const totals = getMealTotals(meal)

	const handleDelete = () => {
		if (!mealId) {
			return
		}

		Alert.alert('Supprimer le repas', 'Voulez-vous supprimer ce repas ?', [
			{ text: 'Annuler', style: 'cancel' },
			{
				text: 'Supprimer',
				style: 'destructive',
				onPress: () => {
					removeMeal(mealId)
					router.back()
				},
			},
		])
	}

  return (
		<SafeAreaView style={styles.safe} edges={['top']}>
			<ScrollView contentContainerStyle={styles.container}>
				<Text style={styles.title}>{meal.name}</Text>
				<Text style={styles.subtitle}>{meal.date}</Text>

				<View style={styles.summaryCard}>
					<Text style={styles.summaryTitle}>Total nutritionnel</Text>
					<View style={styles.badgesRow}>
						<Text style={[styles.nutriBadge, styles.caloriesBadge]}>{Math.round(totals.calories)} kcal</Text>
						<Text style={[styles.nutriBadge, styles.proteinsBadge]}>{totals.proteins} g prot</Text>
						<Text style={[styles.nutriBadge, styles.carbsBadge]}>{totals.carbs} g gluc</Text>
						<Text style={[styles.nutriBadge, styles.fatsBadge]}>{totals.fats} g lip</Text>
					</View>
				</View>

				<View style={styles.foodSection}>
					<Text style={styles.sectionTitle}>Aliments ({meal.foods.length})</Text>
					{meal.foods.length === 0 ? <Text>Aucun aliment ajoute.</Text> : null}
					{meal.foods.map((food) => renderFoodRow(food, meal.id))}
				</View>

				<Pressable style={styles.deleteButton} onPress={handleDelete}>
					<Ionicons name="trash-outline" size={16} color="#FFFFFF" />
					<Text style={styles.deleteLabel}>Supprimer le repas</Text>
				</Pressable>
			</ScrollView>
		</SafeAreaView>
  )
}

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: '#F3F4F6',
	},
	container: {
		padding: 16,
		gap: 12,
		backgroundColor: '#F3F4F6',
	},
	centered: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 10,
		padding: 20,
	},
	title: {
		fontSize: 30,
		fontWeight: '700',
	},
	subtitle: {
		fontSize: 13,
		color: '#8A8A8A',
	},
	summaryCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 10,
		padding: 12,
		gap: 8,
	},
	summaryTitle: {
		fontWeight: '700',
		fontSize: 15,
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: '700',
	},
	foodSection: {
		gap: 10,
	},
	foodRow: {
		backgroundColor: '#FFFFFF',
		borderRadius: 10,
		padding: 10,
		gap: 10,
	},
	foodTopRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 10,
	},
	foodImage: {
		width: 34,
		height: 34,
		borderRadius: 6,
		backgroundColor: '#F1F1F1',
	},
	foodImagePlaceholder: {
		width: 34,
		height: 34,
		borderRadius: 6,
		backgroundColor: '#F1F1F1',
		alignItems: 'center',
		justifyContent: 'center',
	},
	foodMainInfo: {
		flex: 1,
		paddingRight: 8,
	},
	foodName: {
		fontWeight: '700',
		fontSize: 14,
	},
	foodMeta: {
		fontSize: 12,
		color: '#8F8F8F',
		marginTop: 2,
	},
	badgesRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 6,
	},
	nutriBadge: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 6,
		fontSize: 11,
		fontWeight: '700',
	},
	caloriesBadge: {
		backgroundColor: '#E8F5E9',
		color: '#2E7D32',
	},
	proteinsBadge: {
		backgroundColor: '#E3F2FD',
		color: '#1E88E5',
	},
	carbsBadge: {
		backgroundColor: '#FFF3E0',
		color: '#FB8C00',
	},
	fatsBadge: {
		backgroundColor: '#FDECEC',
		color: '#E53935',
	},
	deleteButton: {
		backgroundColor: '#F44336',
		borderRadius: 8,
		paddingVertical: 12,
		alignItems: 'center',
		justifyContent: 'center',
		flexDirection: 'row',
		gap: 8,
		marginTop: 4,
	},
	deleteLabel: {
		fontWeight: '700',
		color: '#FFFFFF',
	},
	error: {
		fontWeight: '700',
		textAlign: 'center',
	},
})
