import { useLocalSearchParams } from 'expo-router'
import { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { FoodProduct, getProductByBarcode } from '../../../lib/open-food-facts'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>()
  const barcode = useMemo(() => (Array.isArray(id) ? id[0] : id) || '', [id])

  const [product, setProduct] = useState<FoodProduct | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!barcode) {
      setIsLoading(false)
      setError('Code-barres invalide.')
      return
    }

    let isActive = true

    const fetchProduct = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const data = await getProductByBarcode(barcode)
        if (!isActive) {
          return
        }

        if (!data) {
          setProduct(null)
          setError('Produit non trouve dans Open Food Facts.')
          return
        }

        setProduct(data)
      } catch {
        if (isActive) {
          setError('Erreur de recuperation du produit.')
          setProduct(null)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      isActive = false
    }
  }, [barcode])

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Chargement du produit...</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
      </View>
    )
  }

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>Produit non trouve.</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.subtitle}>Code-barres: {product.code}</Text>
        {product.brands ? <Text style={styles.subtitle}>Marque: {product.brands}</Text> : null}
        <Text style={styles.subtitle}>
          Nutri-Score: {(product.nutriscoreGrade || 'N/A').toUpperCase()}
        </Text>

        {product.imageUrl ? <Image source={{ uri: product.imageUrl }} style={styles.image} /> : null}

        <View style={styles.nutritionCard}>
          <Text style={styles.cardTitle}>Valeurs pour 100g</Text>
          <Text>Calories: {product.nutriments.energyKcal100g ?? 'N/A'} kcal</Text>
          <Text>Proteines: {product.nutriments.proteins100g ?? 'N/A'} g</Text>
          <Text>Glucides: {product.nutriments.carbohydrates100g ?? 'N/A'} g</Text>
          <Text>Lipides: {product.nutriments.fat100g ?? 'N/A'} g</Text>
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
  image: {
    width: '100%',
    height: 260,
    borderRadius: 8,
    resizeMode: 'contain',
  },
  nutritionCard: {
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
