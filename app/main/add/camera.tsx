import { CameraView, useCameraPermissions } from 'expo-camera'
import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'
import { getProductByBarcode } from '../../lib/open-food-facts'
import { useMealDraft } from '../../lib/meal-draft-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function CameraScreen() {
	const router = useRouter()
	const { addFoodFromProduct } = useMealDraft()
	const [isCheckingProduct, setIsCheckingProduct] = useState(false)
	const [scanBlocked, setScanBlocked] = useState(false)
	const [scanMessage, setScanMessage] = useState<string | null>(null)
	const [permission, requestPermission] = useCameraPermissions()

	useEffect(() => {
		requestPermission()
	}, [requestPermission])

	if (!permission) {
		return (
			<View style={styles.centered}>
				<ActivityIndicator size="large" />
				<Text>Vérification des permissions caméra...</Text>
			</View>
		)
	}

	if (!permission.granted) {
		return (
			<SafeAreaView style={styles.permissionScreen} edges={['top', 'bottom']}>
				<Ionicons name="camera-outline" size={44} color="#D0D0D0" />
				<Text style={styles.text}>
					Le scanner a besoin de la caméra pour fonctionner.
				</Text>
				{permission.canAskAgain ? (
					<Pressable style={styles.permissionButton} onPress={requestPermission}>
						<Text style={styles.permissionButtonLabel}>Autoriser la caméra</Text>
					</Pressable>
				) : (
					<Text style={styles.text}>
						Activez la caméra depuis les réglages de votre téléphone.
					</Text>
				)}
			</SafeAreaView>
		)
	}

	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<CameraView
				style={StyleSheet.absoluteFillObject}
				facing="back"
				onBarcodeScanned={scanBlocked ? undefined : async ({ data }) => {
					if (!data) {
						return
					}

					setScanBlocked(true)
					setScanMessage(null)
					setIsCheckingProduct(true)

					try {
						const product = await getProductByBarcode(data)

						if (!product) {
							setScanMessage('Produit scanné non trouvé dans Open Food Facts.')
							setScanBlocked(false)
							return
						}

						addFoodFromProduct(product)
						setScanMessage('Produit ajoute au repas.')
						router.back()
					} catch {
						setScanMessage('Erreur pendant le scan. Réessayez.')
						setScanBlocked(false)
					} finally {
						setIsCheckingProduct(false)
					}
				}}
			/>

			<View style={styles.scanFrameContainer}>
				<View style={styles.scanFrame}>
					<Text style={styles.scanFrameText}>Placez le code-barres dans le cadre</Text>
				</View>
			</View>

			<View style={styles.overlayBottom}>
				{isCheckingProduct ? <Text style={styles.overlayText}>Recherche du produit...</Text> : null}
				{scanMessage ? <Text style={styles.overlayText}>{scanMessage}</Text> : null}
				{scanBlocked && !isCheckingProduct ? (
					<Pressable style={styles.retryButton} onPress={() => setScanBlocked(false)}>
						<Text style={styles.retryButtonLabel}>Scanner à nouveau</Text>
					</Pressable>
				) : null}
			</View>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#000000',
	},
	centered: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		padding: 20,
		gap: 12,
	},
	permissionScreen: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		padding: 24,
		gap: 12,
		backgroundColor: '#F3F4F6',
	},
	text: {
		textAlign: 'center',
		fontSize: 15,
		lineHeight: 20,
		color: '#6B7280',
	},
	permissionButton: {
		marginTop: 10,
		backgroundColor: '#4CAF50',
		paddingHorizontal: 16,
		paddingVertical: 10,
		borderRadius: 10,
	},
	permissionButtonLabel: {
		color: '#FFFFFF',
		fontWeight: '600',
	},
	scanFrameContainer: {
		...StyleSheet.absoluteFillObject,
		justifyContent: 'center',
		alignItems: 'center',
	},
	scanFrame: {
		width: 220,
		height: 120,
		borderWidth: 2,
		borderColor: '#22C55E',
		borderRadius: 10,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: 'rgba(0,0,0,0.35)',
	},
	scanFrameText: {
		fontSize: 12,
		color: '#FFFFFF',
	},
	overlayBottom: {
		position: 'absolute',
		bottom: 24,
		left: 20,
		right: 20,
		gap: 12,
	},
	overlayText: {
		textAlign: 'center',
		fontWeight: '600',
		color: '#FFFFFF',
		backgroundColor: 'rgba(0,0,0,0.4)',
		paddingVertical: 10,
		paddingHorizontal: 12,
		borderRadius: 8,
	},
	retryButton: {
		marginTop: 8,
		borderWidth: 1,
		borderColor: '#FFFFFF',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 10,
		backgroundColor: 'rgba(0,0,0,0.4)',
	},
	retryButtonLabel: {
		fontWeight: '600',
		color: '#FFFFFF',
	},
})
