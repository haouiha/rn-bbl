import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { FavoritesScreen } from '../features/favorites/screens/FavoritesScreen';

export type FavoritesStackParamList = {
  FavoritesList: undefined;
};

const Stack = createNativeStackNavigator<FavoritesStackParamList>();

export function FavoritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="FavoritesList"
        component={FavoritesScreen}
        options={{ title: 'Favorites' }}
      />
    </Stack.Navigator>
  );
}
