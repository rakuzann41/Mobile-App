import { images } from '@/constants'
import { Tabs } from 'expo-router'
import { Image, Text, View } from 'react-native'

export default function _Layout() {
  const isAuthenticated: boolean = true

  if (!isAuthenticated) {
    const { Redirect } = require('expo-router')
    return <Redirect href='/(auth)/sign-in' />
  }

  return (
    <Tabs screenOptions={{ headerShown: false, tabBarShowLabel: false }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="tab-icon">
              <Image
                source={images.home}
                className="size-6"
                resizeMode="contain"
                tintColor={focused ? '#FF6B35' : '#666'}
              />
              <Text style={{ color: focused ? '#FF6B35' : '#666', fontSize: 10 }}>
                Home
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="tab-icon">
              <Image
                source={images.search}
                className="size-6"
                resizeMode="contain"
                tintColor={focused ? '#FF6B35' : '#666'}
              />
              <Text style={{ color: focused ? '#FF6B35' : '#666', fontSize: 10 }}>
                Search
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="tab-icon">
              <Image
                source={images.bag}
                className="size-6"
                resizeMode="contain"
                tintColor={focused ? '#FF6B35' : '#666'}
              />
              <Text style={{ color: focused ? '#FF6B35' : '#666', fontSize: 10 }}>
                Cart
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View className="tab-icon">
              <Image
                source={images.user}
                className="size-6"
                resizeMode="contain"
                tintColor={focused ? '#FF6B35' : '#666'}
              />
              <Text style={{ color: focused ? '#FF6B35' : '#666', fontSize: 10 }}>
                Profile
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  )
}