import { Link } from 'expo-router'
import { useEffect, useMemo, useState } from 'react'
import {
  ActivityIndicator,
	Alert,
	Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { FoodProduct, searchProducts } from '../../lib/open-food-facts'
import { MealName } from '../../lib/models'
import { useMealDraft } from '../../lib/meal-draft-context'
import { useMeals } from '../../lib/meals-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function AddIndexScreen() {
	const mealTypes: MealName[] = ['Petit-dejeuner', 'Dejeuner', 'Diner', 'Snack']
	const [query, setQuery] = useState('')
	const [debouncedQuery, setDebouncedQuery] = useState('')
	const [results, setResults] = useState<FoodProduct[]>([])
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const {
		selectedMeal,
		foods,
		setSelectedMeal,
		addFoodFromProduct,
		removeFoodFromMealDraft,
		resetMealDraft,
	} =
		useMealDraft()
	const { addMeal } = useMeals()

	const addedFoodIds = useMemo(() => new Set(foods.map((food) => food.id)), [foods])

	useEffect(() => {
		const timeout = setTimeout(() => {
			setDebouncedQuery(query.trim())
		}, 500)

		return () => clearTimeout(timeout)
	}, [query])

	useEffect(() => {
		if (debouncedQuery.length < 2) {
			setResults([])
			setError(null)
			return
		}

		let isActive = true

		const runSearch = async () => {
			try {
				setIsLoading(true)
				setError(null)

				const products = await searchProducts(debouncedQuery)
				if (isActive) {
					setResults(products)
				}
			} catch {
				if (isActive) {
					setError('Impossible de recuperer les produits pour le moment.')
					setResults([])
				}
			} finally {
				if (isActive) {
					setIsLoading(false)
				}
			}
		}

		runSearch()

		return () => {
			isActive = false
		}
	}, [debouncedQuery])

	const handleValidate = () => {
		if (foods.length === 0) {
			Alert.alert('Repas vide', 'Ajoutez au moins un aliment avant de valider.')
			return
		}

		addMeal(selectedMeal, foods)
		Alert.alert('Repas enregistre', `Votre repas "${selectedMeal}" a ete enregistre.`)
		resetMealDraft()
		setQuery('')
		setResults([])
	}

	return (
		<SafeAreaView style={styles.screen} edges={['top']}>
			<Text style={styles.headerTitle}>Nouveau repas</Text>
			<ScrollView
				contentContainerStyle={[styles.container, styles.containerGrow]}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
			>

			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Type de repas</Text>
				<View style={styles.mealTypeRow}>
					{mealTypes.map((mealType) => {
						const isSelected = mealType === selectedMeal

						return (
							<Pressable
								key={mealType}
								style={[styles.mealTypeButton, isSelected ? styles.mealTypeButtonActive : null]}
								onPress={() => setSelectedMeal(mealType)}
							>
								<Text style={[styles.mealTypeLabel, isSelected ? styles.mealTypeLabelActive : null]}>
									{mealType.replace('-', ' ')}
								</Text>
							</Pressable>
						)
					})}
				</View>
			</View>

			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Rechercher un aliment</Text>
				<View style={styles.searchRow}>
					<View style={styles.searchInputWrapper}>
						<Ionicons name="search" size={16} color="#A5A5A5" />
						<TextInput
							value={query}
							onChangeText={setQuery}
							placeholder="Rechercher un produit..."
							style={styles.searchInput}
							autoCapitalize="none"
							autoCorrect={false}
						/>
					</View>

					<Link href="/main/add/camera" asChild>
						<Pressable style={styles.scanButton}>
							<Ionicons name="barcode" size={16} color="#FFFFFF" />
						</Pressable>
					</Link>
				</View>
			</View>

			{query.trim().length > 0 && query.trim().length < 2 ? (
				<Text style={styles.helperText}>Tapez au moins 2 caracteres.</Text>
			) : null}

			{isLoading ? (
				<View style={styles.loadingRow}>
					<ActivityIndicator size="small" />
					<Text style={styles.loadingText}>Recherche en cours...</Text>
				</View>
			) : null}

			{error ? <Text style={styles.errorText}>{error}</Text> : null}

			{!isLoading && !error && debouncedQuery.length >= 2 && results.length === 0 ? (
				<Text>Aucun produit trouve.</Text>
			) : null}

			<View style={styles.section}>
				{results.length > 0 ? <Text style={styles.sectionTitle}>Resultats</Text> : null}
				{results.map((product) => (
					<Pressable
						key={product.code}
						style={styles.productCard}
						onPress={() => addFoodFromProduct(product)}
					>
						{product.imageUrl ? (
							<Image source={{ uri: product.imageUrl }} style={styles.productImage} />
						) : (
							<View style={styles.productImagePlaceholder}>
								<Ionicons name="image-outline" size={14} color="#9E9E9E" />
							</View>
						)}

						<View style={styles.productInfo}>
							<Text numberOfLines={1} style={styles.productName}>{product.name}</Text>
							{product.brands ? <Text style={styles.productMeta}>{product.brands}</Text> : null}
							<Text style={styles.productMeta}>
								{Math.round(product.nutriments.energyKcal100g ?? 0)} kcal
							</Text>
						</View>
						<View style={[styles.addCircle, addedFoodIds.has(product.code) ? styles.addCircleDisabled : null]}>
							<Ionicons name={addedFoodIds.has(product.code) ? 'checkmark' : 'add'} size={14} color="#FFFFFF" />
						</View>
					</Pressable>
				))}
			</View>

			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Aliments ajoutes ({foods.length})</Text>
				{foods.length === 0 ? <Text>Aucun aliment ajoute.</Text> : null}
				{foods.map((food) => (
					<View key={food.id} style={styles.addedFoodCard}>
						{food.imageUrl ? (
							<Image source={{ uri: food.imageUrl }} style={styles.productImage} />
						) : (
							<View style={styles.productImagePlaceholder}>
								<Ionicons name="image-outline" size={14} color="#9E9E9E" />
							</View>
						)}

						<View style={styles.productInfo}>
							<Text numberOfLines={1} style={styles.productName}>{food.name}</Text>
							{food.brand ? <Text style={styles.productMeta}>{food.brand}</Text> : null}
							<Text style={styles.productMeta}>{Math.round(food.calories)} kcal</Text>
						</View>
						<Pressable style={styles.removeCircle} onPress={() => removeFoodFromMealDraft(food.id)}>
							<Ionicons name="close" size={12} color="#FFFFFF" />
						</Pressable>
					</View>
				))}
			</View>
			</ScrollView>

			<View style={styles.footerAction}>
				<Pressable style={styles.validateButton} onPress={handleValidate}>
					<Text style={styles.buttonLabel}>Valider le repas</Text>
				</Pressable>
			</View>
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
		padding: 16,
		gap: 16,
		paddingBottom: 90,
	},
	containerGrow: {
		flexGrow: 1,
	},
	section: {
		gap: 8,
	},
	sectionTitle: {
		fontWeight: '700',
		fontSize: 15,
	},
	mealTypeRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	mealTypeButton: {
		backgroundColor: '#FFFFFF',
		borderRadius: 999,
		paddingVertical: 7,
		paddingHorizontal: 12,
	},
	mealTypeButtonActive: {
		backgroundColor: '#4CAF50',
	},
	mealTypeLabel: {
		fontWeight: '600',
		fontSize: 12,
	},
	mealTypeLabelActive: {
		color: '#FFFFFF',
	},
	searchRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	searchInputWrapper: {
		flex: 1,
		height: 40,
		borderRadius: 8,
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 10,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	searchInput: {
		flex: 1,
		fontSize: 13,
		paddingVertical: 0,
	},
	scanButton: {
		width: 32,
		height: 32,
		borderRadius: 10,
		backgroundColor: '#4CAF50',
		alignItems: 'center',
		justifyContent: 'center',
	},
	buttonLabel: {
		color: '#FFFFFF',
		fontWeight: '600',
		fontSize: 14,
	},
	helperText: {
		fontSize: 12,
		color: '#9E9E9E',
	},
	loadingRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	loadingText: {
		fontSize: 12,
	},
	errorText: {
		fontWeight: '600',
		fontSize: 12,
		color: '#D9534F',
	},
	productCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 8,
		paddingVertical: 8,
		paddingHorizontal: 10,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: 10,
	},
	productInfo: {
		flex: 1,
	},
	productImage: {
		width: 34,
		height: 34,
		borderRadius: 6,
		backgroundColor: '#F1F1F1',
	},
	productImagePlaceholder: {
		width: 34,
		height: 34,
		borderRadius: 6,
		backgroundColor: '#F1F1F1',
		alignItems: 'center',
		justifyContent: 'center',
	},
	productName: {
		fontWeight: '700',
		fontSize: 13,
	},
	productMeta: {
		fontSize: 12,
		color: '#8F8F8F',
		marginTop: 1,
	},
	addCircle: {
		width: 20,
		height: 20,
		borderRadius: 10,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#4CAF50',
	},
	addCircleDisabled: {
		backgroundColor: '#9E9E9E',
	},
	addedFoodCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 8,
		paddingVertical: 8,
		paddingHorizontal: 10,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: 10,
	},
	removeCircle: {
		width: 18,
		height: 18,
		borderRadius: 9,
		backgroundColor: '#EF5350',
		alignItems: 'center',
		justifyContent: 'center',
	},
	footerAction: {
		position: 'absolute',
		left: 16,
		right: 16,
		bottom: 12,
	},
	validateButton: {
		borderRadius: 10,
		paddingVertical: 14,
		alignItems: 'center',
		backgroundColor: '#4CAF50',
	},
})
