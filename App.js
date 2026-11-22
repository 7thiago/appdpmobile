import React from 'react';
import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PostsProvider } from './context/PostsContext';
import { colors } from './theme';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ApiListScreen from './screens/ApiListScreen';
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabIcon = (emoji) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Cardápio', tabBarLabel: 'Início', tabBarIcon: tabIcon('🏠') }}
      />
      <Tab.Screen
        name="Api"
        component={ApiListScreen}
        options={{ title: 'Pedidos da API', tabBarLabel: 'API', tabBarIcon: tabIcon('🌐') }}
      />
      <Tab.Screen
        name="Cadastro"
        component={RegisterScreen}
        options={{ title: 'Cadastro', tabBarLabel: 'Cadastro', tabBarIcon: tabIcon('📝') }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PostsProvider>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator>
            <Stack.Screen
              name="Onboarding"
              component={OnboardingScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="Detalhe"
              component={DetailScreen}
              options={{
                title: 'Detalhes',
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: '#fff',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PostsProvider>
    </SafeAreaProvider>
  );
}
