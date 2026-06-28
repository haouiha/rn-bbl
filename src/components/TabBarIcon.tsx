import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface TabBarIconProps {
  name: string;
  color: string;
  size?: number;
}

export function TabBarIcon({ name, color, size = 22 }: TabBarIconProps) {
  return <Ionicons name={name} color={color} size={size} />;
}
