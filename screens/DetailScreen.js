import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { usePosts } from '../context/PostsContext';
import { sendOrder } from '../services/orders';
import { colors, formatPrice } from '../theme';

export default function DetailScreen({ route, navigation }) {
  const { product } = route.params;
  const insets = useSafeAreaInsets();
  const { items, addItem } = useCart();

  // Quantas unidades deste produto já estão no carrinho
  const inCart = items.find((i) => i.product.id === product.id)?.quantity ?? 0;

  const { addOrder } = usePosts();
  const [buying, setBuying] = useState(false);

  // Compra direta de 1 unidade
  const handleBuy = async () => {
    setBuying(true);
    try {
      const order = await sendOrder([{ product, quantity: 1 }], product.price);
      addOrder(order); // aparece na aba API
      Alert.alert('Item comprado!', `Você comprou: ${product.name}.\n${order.title}`, [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível concluir a compra. Verifique sua internet.');
    } finally {
      setBuying(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.imageBox}>
          <Text style={styles.emoji}>{product.emoji}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Linha (row): preço à esquerda, preço antigo à direita */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.promo && (
              <Text style={styles.oldPrice}>{formatPrice(product.oldPrice)}</Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Botões sempre visíveis, fora do ScrollView */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        {inCart > 0 && (
          <Pressable onPress={() => navigation.popTo('Main', { screen: 'Carrinho' })}>
            <Text style={styles.cartInfo}>
              {inCart} no carrinho • <Text style={styles.cartLink}>Ver carrinho</Text>
            </Text>
          </Pressable>
        )}
        <View style={styles.buttonRow}>
          <CustomButton
            title="Adicionar"
            variant="outline"
            onPress={() => addItem(product)}
            style={styles.button}
          />
          <CustomButton
            title="Comprar"
            onPress={handleBuy}
            loading={buying}
            style={styles.button}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  imageBox: {
    height: 240,
    backgroundColor: colors.highlight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 110 },
  body: { padding: 20 },
  name: { fontSize: 26, fontWeight: '800', color: colors.text, marginBottom: 10 },
  description: { fontSize: 16, color: colors.muted, lineHeight: 24, marginBottom: 20 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  price: { fontSize: 30, fontWeight: '800', color: colors.primary },
  oldPrice: { fontSize: 16, color: colors.muted, textDecorationLine: 'line-through' },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cartInfo: { textAlign: 'center', color: colors.muted, marginBottom: 10 },
  cartLink: { color: colors.primary, fontWeight: '700' },
  // Linha (row): os dois botões dividem a largura
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  button: { flex: 1 },
});
