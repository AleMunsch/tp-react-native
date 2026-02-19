import { Stack } from 'expo-router/stack'
import { MealDraftProvider } from '../../lib/meal-draft-context'

export default function Layout() {
	return (
		<MealDraftProvider>
			<Stack>
				<Stack.Screen name="index" options={{ headerShown: false }} />
				<Stack.Screen name="product/[id]" options={{ headerShown: false }} />
			</Stack>
		</MealDraftProvider>
	)
}
