import { useClerk } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export const SignOutButton = () => {
  // Use useClerk() to access the signOut() function
  const {signOut} = useClerk()
  const router = useRouter()

  const handleSignOut = async () => {
    try {
      await signOut()
      // Redirect to your desired page
      router.replace('/')
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }

  return (
    <TouchableOpacity style={styles.button} onPress={handleSignOut}>
      <View style={styles.content}>
        <Ionicons name="log-out-outline" size={16} color="#EF5350" />
        <Text style={styles.label}>Se déconnecter</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: '#EF5350',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    color: '#EF5350',
    fontWeight: '700',
  },
})