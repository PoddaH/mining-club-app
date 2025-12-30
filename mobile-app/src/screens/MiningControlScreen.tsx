import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Server, Zap } from 'lucide-react-native';

export function MiningControlScreen() {
  const [intensity, setIntensity] = useState(80);
  const [selectedPool, setSelectedPool] = useState('pool1');

  const pools = [
    { id: 'pool1', name: 'BTC Pool Alpha', apy: '8.5%', difficulty: 'High' },
    { id: 'pool2', name: 'ETH Pool Pro', apy: '12.3%', difficulty: 'Medium' },
    { id: 'pool3', name: 'Multi-Coin Pool', apy: '6.8%', difficulty: 'Low' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1 px-4 pt-4">
        <Text className="text-2xl font-bold text-white mb-6">Mining Control</Text>

        {/* Intensity Control */}
        <View className="bg-surface border border-white/10 rounded-3xl p-6 mb-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white font-bold text-lg">Mining Intensity</Text>
            <Text className="text-primary font-bold">{intensity}%</Text>
          </View>
          
          <View className="h-4 bg-white/10 rounded-full overflow-hidden mb-2 relative">
             <View style={{ width: `${intensity}%` }} className="h-full bg-primary" />
          </View>
          <Text className="text-gray-400 text-xs text-center">Adjusting intensity affects device performance</Text>
          
          <View className="flex-row justify-between mt-4">
            <TouchableOpacity onPress={() => setIntensity(Math.max(0, intensity - 10))} className="bg-white/5 p-3 rounded-xl">
               <Text className="text-white font-bold">-10%</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIntensity(Math.min(100, intensity + 10))} className="bg-white/5 p-3 rounded-xl">
               <Text className="text-white font-bold">+10%</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pool Selection */}
        <Text className="text-lg font-bold text-white mb-4">Select Pool</Text>
        <View className="space-y-4 mb-24">
          {pools.map((pool) => (
            <TouchableOpacity
              key={pool.id}
              onPress={() => setSelectedPool(pool.id)}
              className={`bg-surface border rounded-2xl p-4 ${selectedPool === pool.id ? 'border-primary bg-primary/10' : 'border-white/10'}`}
            >
              <View className="flex-row justify-between items-center mb-2">
                <View className="flex-row items-center">
                  <Server color={selectedPool === pool.id ? '#00d4ff' : '#6b7280'} size={20} className="mr-3" />
                  <Text className={`font-bold ${selectedPool === pool.id ? 'text-primary' : 'text-white'}`}>{pool.name}</Text>
                </View>
                {selectedPool === pool.id && <View className="w-3 h-3 rounded-full bg-primary" />}
              </View>
              
              <View className="flex-row justify-between mt-2 pl-8">
                <View>
                  <Text className="text-gray-500 text-xs">APY</Text>
                  <Text className="text-green-400 font-bold">{pool.apy}</Text>
                </View>
                <View>
                   <Text className="text-gray-500 text-xs">Difficulty</Text>
                   <Text className="text-white font-bold">{pool.difficulty}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}