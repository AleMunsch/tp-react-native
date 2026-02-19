import { useUser } from '@clerk/clerk-expo'
import Ionicons from '@expo/vector-icons/Ionicons'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SignOutButton } from '../components/sign-out-button'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileScreen() {
	const { user } = useUser()
	const email = user?.emailAddresses?.[0]?.emailAddress ?? 'Inconnu'

	return (
		<SafeAreaView style={styles.safe} edges={['top']}>
			<ScrollView contentContainerStyle={styles.container}>
				<View style={styles.card}>
					<View style={styles.avatarCircle}>
						<Ionicons name="person" size={22} color="#4CAF50" />
					</View>
					<Text style={styles.email}>{email}</Text>
				</View>

				<SignOutButton />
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
		flex: 1,
		padding: 16,
		gap: 12,
		backgroundColor: '#F3F4F6',
	},
	card: {
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 20,
		alignItems: 'center',
		gap: 10,
	},
	avatarCircle: {
		width: 52,
		height: 52,
		borderRadius: 26,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#E8F5E9',
	},
	email: {
		fontWeight: '600',
		color: '#3D3D3D',
	},
})
