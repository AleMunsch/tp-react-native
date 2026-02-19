export type Nutriments = {
  energyKcal100g?: number
  proteins100g?: number
  carbohydrates100g?: number
  fat100g?: number
}

export type FoodProduct = {
  code: string
  name: string
  brands?: string
  imageUrl?: string
  nutriscoreGrade?: string
  nutriments: Nutriments
}

const OFF_BASE_URL = 'https://fr.openfoodfacts.org'
const USER_AGENT = 'TP-Note/1.0 (ReactNative; Expo)'

const commonHeaders = {
  Accept: 'application/json',
  'User-Agent': USER_AGENT,
}

const PRODUCT_FIELDS = [
  'code',
  'product_name',
  'product_name_fr',
  'product_name_en',
  'brands',
  'nutriments',
  'image_url',
  'nutriscore_grade',
].join(',')

function toNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) {
      return parsed
    }
  }

  return undefined
}

function normalizeProduct(rawProduct: any): FoodProduct | null {
  if (!rawProduct?.code) {
    return null
  }

  const nutriments = rawProduct.nutriments ?? {}

  return {
    code: String(rawProduct.code),
    name:
      rawProduct.product_name ||
      rawProduct.product_name_fr ||
      rawProduct.product_name_en ||
      'Produit sans nom',
    brands: rawProduct.brands || undefined,
    imageUrl: rawProduct.image_url || undefined,
    nutriscoreGrade: rawProduct.nutriscore_grade || undefined,
    nutriments: {
      energyKcal100g: toNumber(nutriments['energy-kcal_100g']),
      proteins100g: toNumber(nutriments.proteins_100g),
      carbohydrates100g: toNumber(nutriments.carbohydrates_100g),
      fat100g: toNumber(nutriments.fat_100g),
    },
  }
}

export async function searchProducts(searchTerm: string): Promise<FoodProduct[]> {
  const trimmedTerm = searchTerm.trim()
  if (!trimmedTerm) {
    return []
  }

  const queryParams = new URLSearchParams({
    search_terms: trimmedTerm,
    search_simple: '1',
    action: 'process',
    json: '1',
    fields: PRODUCT_FIELDS,
    page_size: '10',
  })

  const response = await fetch(`${OFF_BASE_URL}/cgi/search.pl?${queryParams.toString()}`, {
    headers: commonHeaders,
  })

  if (!response.ok) {
    throw new Error('Erreur lors de la recherche de produits')
  }

  const data = await response.json()
  const products = Array.isArray(data?.products) ? data.products : []

  return products
    .map((product: unknown) => normalizeProduct(product))
    .filter((product: FoodProduct | null): product is FoodProduct => product !== null)
}

export async function getProductByBarcode(barcode: string): Promise<FoodProduct | null> {
  const response = await fetch(
    `${OFF_BASE_URL}/api/v2/product/${encodeURIComponent(barcode)}.json?fields=${PRODUCT_FIELDS}`,
    {
      headers: commonHeaders,
    }
  )

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération du produit')
  }

  const data = await response.json()

  if (!data?.product || data?.status === 0) {
    return null
  }

  return normalizeProduct(data.product)
}
