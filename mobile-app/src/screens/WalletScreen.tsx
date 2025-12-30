import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpRight, ArrowDownLeft, Bitcoin } from 'lucide-react-native';

export function WalletScreen() {
  const assets = [
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.0421', value: '1,842.50', change: '+2.4%' },
    { symbol: 'ETH', name: 'Ethereum', balance: '1.2405', value: '2,450.12', change: '+1.8%' },
    { symbol: 'USDT', name: 'Tether', balance: '450.00', value: '450.00', change: '0.0%' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView className="flex-1 px-4 pt-4">
        <Text className="text-2xl font-bold text-white mb-6">Wallet</Text>

        {/* Total Balance */}
        <View className="bg-surface border border-white/10 rounded-3xl p-6 mb-6">
          <Text className="text-gray-400 text-sm mb-1">Total Balance</Text>
          <Text className="text-4xl font-bold text-white mb-6">$4,742.62</Text>

          <View className="flex-row gap-4">
            <TouchableOpacity className="flex-1 bg-primary/20 border border-primary/50 rounded-xl p-3 flex-row items-center justify-center">
              <ArrowUpRight color="#00d4ff" size={20} />
              <Text className="text-primary font-bold ml-2">Deposit</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 flex-row items-center justify-center">
              <ArrowDownLeft color="white" size={20} />
              <Text className="text-white font-bold ml-2">Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Assets List */}
        <Text className="text-lg font-bold text-white mb-4">Your Assets</Text>
        <View className="space-y-4 mb-24">
          {assets.map((asset, index) => (
            <View key={index} className="flex-row items-center justify-between bg-surface/50 border border-white/5 rounded-2xl p-4">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-white/10 items-center justify-center mr-3">
                  <Text className="text-white font-bold">{asset.symbol[0]}</Text>
                </View>
                <View>
                  <Text className="text-white font-bold">{asset.name}</Text>
                  <Text className="text-gray-400 text-xs">{asset.balance} {asset.symbol}</Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-white font-bold">${asset.value}</Text>
                <Text className="text-green-400 text-xs">{asset.change}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}