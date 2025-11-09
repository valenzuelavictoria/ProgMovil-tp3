import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import MapScreen from './src/screens/MapScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#ffc107' },
          headerTintColor: '#000',
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'ConfBeer 🍺' }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detalle de conferencia' }} />
        <Stack.Screen name="Map" component={MapScreen} options={{ title: 'Ubicación del evento' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
