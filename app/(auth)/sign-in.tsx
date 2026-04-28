import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { getCurrentUser, signIn } from "@/lib/appwrite";
import useAuthStore from "@/store/auth.store";
import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";

const SignIn = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const { setUser, setIsAuthenticated } = useAuthStore();

  const submit = async () => {
    const { email, password } = form;

    if (!email || !password) {
      return Alert.alert("Error", "Please enter valid email address & password.");
    }

    setIsSubmitting(true);

    try {
      await signIn({ email, password });

      const user = await getCurrentUser();

      if (!user) {
      throw new Error("User not found");
      }

      setUser(user as any);
      setIsAuthenticated(true);

      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="gap-10 bg-white rounded-lg p-5 mt-5">
      <CustomInput
        placeholder="Enter your email"
        value={form.email}
        onChangeText={(text) => setForm((state) => ({ ...state, email: text }))}
        label="Email"
        keyboardType="email-address"
      />

      <CustomInput
        placeholder="Enter your password"
        value={form.password}
        onChangeText={(text) => setForm((state) => ({ ...state, password: text }))}
        label="Password"
        secureTextEntry
      />

      <CustomButton
        title="Sign In"
        isLoading={isSubmitting}
        onPress={submit}
      />

      <View className="flex justify-center mt-5 flex-row gap-2">
        <Text className="base-regular text-gray-100">
          Don't have an account?
        </Text>
        <Link href="/sign-up" asChild>
        <Text className="base-bold text-primary">Sign Up</Text>
        </Link>
      </View>
    </View>
  );
};

export default SignIn;