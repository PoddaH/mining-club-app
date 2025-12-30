import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../lib/supabase';
import { LogOut, User, Bell, Shield } from 'lucide-react-native';

export function SettingsScreen() {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) Alert.alert('Error', error.message);
  };

  const settingsItems = [
    { icon: User, label: 'Profile Settings' },
    { icon: Bell, label: 'Notifications' },
    { icon: Shield, label: 'Security' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1 px-4 pt-4">
        <Text className="text-2xl font-bold text-white mb-8">Settings</Text>

        {/* Profile Card */}
        <View className="flex-row items-center bg-surface border border-white/10 rounded-2xl p-4 mb-8">
          <View className="w-16 h-16 rounded-full bg-primary/20 items-center justify-center border border-primary/50 mr-4">
             <Text className="text-primary text-xl font-bold">JD</Text>
          </View>
          <View>
            <Text className="text-white font-bold text-lg">John Doe</Text>
            <Text className="text-gray-400">Level 5 Miner</Text>
          </View>
        </View>

        {/* Settings List */}
        <View className="bg-surface/50 border border-white/5 rounded-2xl overflow-hidden mb-8">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity 
                key={index}
                className={`flex-row items-center p-4 ${index !== settingsItems.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <Icon color="#9ca3af" size={20} />
                <Text className="text-white ml-3 flex-1">{item.label}</Text>
                <Text className="text-gray-500">{'>'}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity 
          onPress={handleLogout}
          className="flex-row items-center justify-center bg-red-500/10 border border-red-500/20 rounded-xl p-4"
        >
          <LogOut color="#ef4444" size={20} />
          <Text className="text-red-500 font-bold ml-2">Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}