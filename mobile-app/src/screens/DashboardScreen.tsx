import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Zap, Activity, Clock } from 'lucide-react-native';

export function DashboardScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1 px-4 pt-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-gray-400 text-sm">Mining Status</Text>
            <View className="flex-row items-center mt-1">
              <View className="w-2 h-2 rounded-full bg-green-500 mr-2" />
              <Text className="text-green-500 font-bold">Active</Text>
            </View>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-full bg-surface border border-white/10 items-center justify-center">
            <Zap color="#00d4ff" size={20} />
          </TouchableOpacity>
        </View>

        {/* Hero Card */}
        <View className="bg-surface/50 border border-white/10 rounded-3xl p-6 mb-6 items-center overflow-hidden relative">
          <View className="absolute top-0 left-0 right-0 h-1 bg-primary/20" />
          
          <Text className="text-gray-400 mb-2">Current Hash Rate</Text>
          <Text className="text-5xl font-bold text-white mb-1">
            45.2 <Text className="text-2xl text-primary">MH/s</Text>
          </Text>
          <Text className="text-primary/80 text-sm mb-6">+2.4% last 24h</Text>

          <TouchableOpacity className="w-full bg-primary h-14 rounded-full items-center justify-center shadow-lg shadow-primary/20">
            <Text className="text-background font-bold text-lg">Stop Mining</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View className="flex-row gap-4 mb-6">
          <View className="flex-1 bg-surface border border-white/10 rounded-2xl p-4">
            <Clock color="#fbbf24" size={24} className="mb-3" />
            <Text className="text-gray-400 text-xs">Uptime</Text>
            <Text className="text-white font-bold text-lg">14h 22m</Text>
          </View>
          <View className="flex-1 bg-surface border border-white/10 rounded-2xl p-4">
            <Activity color="#a78bfa" size={24} className="mb-3" />
            <Text className="text-gray-400 text-xs">Earnings (24h)</Text>
            <Text className="text-white font-bold text-lg">$12.45</Text>
          </View>
        </View>

        {/* Recent Activity Placeholder */}
        <Text className="text-white font-bold text-lg mb-4">Recent Activity</Text>
        <View className="bg-surface border border-white/10 rounded-2xl p-4 mb-20">
          <Text className="text-gray-400 text-center py-4">No recent activity</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}