import { router } from "expo-router"
import React from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignIn = () => {
  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-center">
      <Text className="h1-bold text-dark-100 mb-2">Sign In</Text>

      <TouchableOpacity
        className="custom-btn mb-4"
        onPress={() => router.replace('/(tabs)')}  // ← replace вместо push
      >
        <Text className="base-bold text-white">Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
        <Text className="paragraph-medium text-center text-gray-500">
          Don't have an account?{' '}
          <Text className="paragraph-bold text-primary">Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default SignIn