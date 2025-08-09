import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importar telas (serão criadas posteriormente)
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import CortexoScreen from '../screens/CortexoScreen';
import ClanScreen from '../screens/ClanScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navegação principal do jogo (após login)
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#2C1810',
          borderTopColor: '#8B4513',
        },
        tabBarActiveTintColor: '#F7931E',
        tabBarInactiveTintColor: '#D2B48C',
        headerStyle: {
          backgroundColor: '#2C1810',
        },
        headerTintColor: '#F5F5DC',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: 'Base',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="home" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen 
        name="Map" 
        component={MapScreen}
        options={{
          title: 'Mapa',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="map" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen 
        name="Cortexo" 
        component={CortexoScreen}
        options={{
          title: 'Cortexo',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="truck" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen 
        name="Clan" 
        component={ClanScreen}
        options={{
          title: 'Clã',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="users" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          title: 'Perfil',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="user" size={size} color={color} />
          // ),
        }}
      />
    </Tab.Navigator>
  );
}

// Navegação de autenticação
function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2C1810',
        },
        headerTintColor: '#F5F5DC',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="Login" 
        component={LoginScreen}
        options={{ title: 'Iron Dawn: Survivor\'s Legacy' }}
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen}
        options={{ title: 'Criar Conta' }}
      />
    </Stack.Navigator>
  );
}

// Navegador principal da aplicação
export default function AppNavigator() {
  // TODO: Implementar lógica de autenticação
  const isAuthenticated = false; // Placeholder

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainTabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

