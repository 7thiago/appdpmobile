import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import CustomButton from '../components/CustomButton';
import { colors } from '../theme';

export default function OnboardingScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + 16 }]}>
      {/* Esta tela tem fundo claro, então os ícones da barra ficam escuros */}
      <StatusBar style="dark" />

      {/* Conteúdo centralizado verticalmente (column + justifyContent: center) */}
      <View style={styles.content}>
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🍔</Text>
        </View>
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.subtitle}>
          O Sabor Express leva lanches, pizzas, bebidas e sobremesas direto até a sua porta.
          Escolha, peça e aproveite!
        </Text>
      </View>

      {/* Botão fixo próximo ao rodapé */}
      <CustomButton
        title="Começar"
        onPress={() => navigation.replace('Main')}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  logoEmoji: { fontSize: 70 },
  title: { fontSize: 34, fontWeight: '800', color: colors.text, marginBottom: 12 },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 24,
  },
  button: { alignSelf: 'stretch' },
});
