import { router } from "expo-router"
import React from "react"
import { Text, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const SignUp = () => {
  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-center">
      <Text className="h1-bold text-dark-100 mb-2">Sign Up</Text>
      <Text className="body-regular text-gray-500 mb-10">
        Create an account to get started!
      </Text>

      <TouchableOpacity
        className="custom-btn mb-4"
        onPress={() => router.push('/(tabs)')}
      >
        <Text className="base-bold text-white">Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
        <Text className="paragraph-medium text-center text-gray-500">
          Already have an account?{' '}
          <Text className="paragraph-bold text-primary">Sign In</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default SignUp