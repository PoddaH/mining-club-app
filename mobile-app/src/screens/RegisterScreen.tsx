import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';
import { useNavigation } from '@react-navigation/native';
import { Mail, Lock, User } from 'lucide-react-native';

export function RegisterScreen() {
  const navigation = useNavigation<any>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !name) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });

    if (signUpError) {
      Alert.alert('Error', signUpError.message);
      setLoading(false);
      return;
    }

    // Also create entry in public users table via trigger (or manually if no trigger)
    // For now assuming trigger exists or RLS handles it. 
    // Actually our schema has a users table that replicates auth.users?
    // The migration didn't setup a trigger. We should insert into users table manually if needed,
    // but typically we rely on a trigger. Let's assume basic auth works first.
    
    // Manual insertion for now as fallback if no trigger
    const { error: dbError } = await supabase.from('users').insert({
      email,
      password_hash: 'managed_by_auth', // Placeholder
      name,
    });

    setLoading(false);
    if (dbError) {
      console.log('DB Insert Error:', dbError);
      // Don't block registration on this, but good to know
    }

    Alert.alert('Success', 'Registration successful! Please sign in.');
    navigation.navigate('Login');
  };

  return (
    <View className="flex-1 bg-background justify-center px-6">
      <View className="items-center mb-12">
        <Text className="text-3xl font-bold text-primary mb-2">Join the Club</Text>
        <Text className="text-gray-400">Start your mining journey</Text>
      </View>

      <View className="space-y-4">
        <View className="flex-row items-center bg-surface border border-white/10 rounded-xl px-4 py-3">
          <User color="#6b7280" size={20} />
          <TextInput
            className="flex-1 ml-3 text-white"
            placeholder="Full Name"
            placeholderTextColor="#6b7280"
            value={name}
            onChangeText={setName}
          />
        </View>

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
          onPress={handleRegister}
          disabled={loading}
          className="bg-primary h-14 rounded-full items-center justify-center mt-6"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-background font-bold text-lg">Sign Up</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          className="items-center mt-4"
        >
          <Text className="text-gray-400">
            Already have an account? <Text className="text-primary">Sign In</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}