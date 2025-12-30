import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';
import { useNavigation } from '@react-navigation/native';
import { Mail, Lock } from 'lucide-react-native';

export function LoginScreen() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);
    if (error) Alert.alert('Error', error.message);
  };

  return (
    <View className="flex-1 bg-background justify-center px-6">
      <View className="items-center mb-12">
        <Text className="text-3xl font-bold text-primary mb-2">Mining Club</Text>
        <Text className="text-gray-400">Welcome back, Miner</Text>
      </View>

      <View className="space-y-4">
        <View className="flex-row items-center bg-surface border border-white/10 rounded-xl px-4 py-3">
          <Mail color="#6b7280" size={20} />
          <TextInput
            className="flex-1 ml-3 text-white"
            placeholder="Email"
            placeholderTextColor="#6b7280"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View className="flex-row items-center bg-surface border border-white/10 rounded-xl px-4 py-3">
          <Lock color="#6b7280" size={20} />
          <TextInput
            className="flex-1 ml-3 text-white"
            placeholder="Password"
            placeholderTextColor="#6b7280"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          className="bg-primary h-14 rounded-full items-center justify-center mt-6"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-background font-bold text-lg">Sign In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
          className="items-center mt-4"
        >
          <Text className="text-gray-400">
            Don't have an account? <Text className="text-primary">Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}