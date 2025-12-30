import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DashboardScreen } from '../screens/DashboardScreen';
import { WalletScreen } from '../screens/WalletScreen';
import { MiningControlScreen } from '../screens/MiningControlScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { LayoutDashboard, Wallet, Cpu, Settings } from 'lucide-react-native';
import { View } from 'react-native';

const Tab = createBottomTabNavigator();

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(22, 33, 62, 0.9)',
          borderTopColor: 'rgba(255, 255, 255, 0.1)',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          height: 80,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#00d4ff',
        tabBarInactiveTintColor: '#6b7280',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 10,
          fontFamily: 'System',
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Wallet color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Mining"
        component={MiningControlScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View className={`p-3 rounded-full ${focused ? 'bg-primary/20' : ''} -mt-4`}>
              <Cpu color={color} size={size + 4} />
            </View>
          ),
          tabBarLabel: 'Mining',
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}