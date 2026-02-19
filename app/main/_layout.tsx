import { Redirect, Tabs } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'
import { MealsProvider } from '../lib/meals-context'
import Ionicons from '@expo/vector-icons/Ionicons'

export default function MainRoutesLayout() {
  const { isSignedIn } = useAuth()

  if (!isSignedIn) {
    return <Redirect href={'/auth/sign-in'} />
  }

  return (
    <MealsProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#9E9E9E',
          tabBarStyle: {
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Repas',
            tabBarIcon: ({ color, size }) => <Ionicons name="restaurant" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="add"
          options={{
            title: 'Ajouter',
            tabBarIcon: ({ color, size }) => <Ionicons name="add-circle" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profil',
            tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />,
          }}
        />
      </Tabs>
    </MealsProvider>
  )
}