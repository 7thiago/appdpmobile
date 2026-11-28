import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { PostsProvider } from './context/PostsContext';
import { CartProvider, useCart } from './context/CartContext';
import CartScreen from './screens/CartScreen';
import { colors } from './theme';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ApiListScreen from './screens/ApiListScreen';
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const TAB_BAR_HEIGHT = 62;

const tabIcon = (emoji) => () => <Text style={styles.tabIcon}>{emoji}</Text>;

function MainTabs() {
  const { totalQuantity } = useCart(); // número exibido no ícone do carrinho
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarLabelStyle: styles.tabLabel,
        // Altura extra para o nome não ser cortado, respeitando a área segura do aparelho
        tabBarStyle: { height: TAB_BAR_HEIGHT + insets.bottom },
        headerStyle: styles.header,
        headerTintColor: '#fff',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Cardápio', tabBarLabel: 'Início', tabBarIcon: tabIcon('🏠') }}
      />
      <Tab.Screen
        name="Carrinho"
        component={CartScreen}
        options={{
          title: 'Carrinho',
          tabBarIcon: tabIcon('🛒'),
          tabBarBadge: totalQuantity > 0 ? totalQuantity : undefined,
        }}
      />
      <Tab.Screen
        name="Api"
        component={ApiListScreen}
        options={{ title: 'Pedidos e clientes', tabBarLabel: 'API', tabBarIcon: tabIcon('🌐') }}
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
        <CartProvider>
          <NavigationContainer>
            {/* Ícones claros na barra do aparelho, sobre o cabeçalho escuro */}
            <StatusBar style="light" />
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
                  headerStyle: styles.header,
                  headerTintColor: '#fff',
                }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </CartProvider>
      </PostsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.primary },
  tabIcon: { fontSize: 17, lineHeight: 22 },
  tabLabel: { fontSize: 11, lineHeight: 14 },
});
