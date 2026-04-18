import React from 'react'
import { Tabs } from 'expo-router'
import { colors } from '@/src/constants/colors'
import { Ionicons } from '@expo/vector-icons'

const TabLayout = () => {
  return (
    <Tabs
        screenOptions={{
            headerShown : false,
            tabBarStyle : {
              backgroundColor : colors.background,
              borderTopColor : colors.surface,
            },
            tabBarInactiveTintColor : colors.primary,
            // tabBarInactiveTintColor : colors.textSecondary
        }}
    >
      <Tabs.Screen 
        name='index'
        options={{
          title: 'Home',
          tabBarIcon : ({ color, size }) => (
            <Ionicons name='home' size={size} color={color}/>
          ),
        }}
        />

        <Tabs.Screen 
          name='add-meal'
          options={{
            title: 'ajouter un repas',
            tabBarIcon : ({ color, size }) => (
              <Ionicons name='add-circle' size={size} color={color}/>
            )
          }}
        />

        <Tabs.Screen 
          name='meals'
          options={{
            title: 'Lists repas',
            tabBarIcon : ({ color, size }) => (
              <Ionicons name='list' size={size} color={color}/>
            )
          }}
        />

    </Tabs>
  );
}

export default TabLayout