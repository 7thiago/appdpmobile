import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';
import CartItem from '../components/CartItem';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { colors, formatPrice } from '../theme';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function CartScreen({ navigation }) {
  const { items, addItem, decreaseItem, removeItem, removePurchased, totalQuantity, totalPrice } =
    useCart();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null); // resumo da compra concluída

  // Ao sair da aba, fecha o resumo para o carrinho voltar ao normal
  useEffect(
    () =>
      navigation.addListener('blur', () => {
        setOrder(null);
        setError(null);
      }),
    [navigation]
  );

  const handleCheckout = async () => {
    const purchase = { items, total: totalPrice };
    setProcessing(true);
    setError(null);
    try {
      // Envia o pedido para a API de teste. O wait deixa o processamento visível.
      await Promise.all([
        axios.post(
          API_URL,
          {
            title: 'Pedido Sabor Express',
            items: purchase.items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
            total: purchase.total,
            userId: 1,
          },
          { timeout: 10000 }
        ),
        wait(2000),
      ]);
      setOrder({ ...purchase, number: String(Date.now()).slice(-6) });
      removePurchased(purchase.items);
    } catch (e) {
      setError('Não foi possível concluir a compra. Verifique sua internet e tente novamente.');
    } finally {
      setProcessing(false);
    }
  };

  // 1) Compra em andamento
  if (processing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.title}>Processando sua compra...</Text>
        <Text style={styles.hint}>Aguarde a confirmação do pedido.</Text>
      </View>
    );
  }

  // 2) Compra concluída: mostra o resumo do pedido
  if (order) {
    return (
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.listContent}
        data={order.items}
        keyExtractor={(item) => String(item.product.id)}
        ListHeaderComponent={
          <View style={styles.successHeader}>
            <Text style={styles.successIcon}>✅</Text>
            <Text style={styles.title}>Compra realizada!</Text>
            <Text style={styles.hint}>Pedido nº {order.number}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.orderLine}>
            <Text style={styles.orderName}>
              {item.quantity}x {item.product.name}
            </Text>
            <Text style={styles.orderValue}>
              {formatPrice(item.product.price * item.quantity)}
            </Text>
          </View>
        )}
        ListFooterComponent={
          <View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total pago</Text>
              <Text style={styles.totalValue}>{formatPrice(order.total)}</Text>
            </View>
            <CustomButton
              title="Voltar ao cardápio"
              onPress={() => navigation.navigate('Home')}
            />
          </View>
        }
      />
    );
  }

  // 3) Carrinho vazio
  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.successIcon}>🛒</Text>
        <Text style={styles.title}>Seu carrinho está vazio</Text>
        <CustomButton
          title="Ver cardápio"
          onPress={() => navigation.navigate('Home')}
          style={styles.emptyButton}
        />
      </View>
    );
  }

  // 4) Carrinho com itens
  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CartItem
            product={item.product}
            quantity={item.quantity}
            onIncrease={() => addItem(item.product)}
            onDecrease={() => decreaseItem(item.product.id)}
            onRemove={() => removeItem(item.product.id)}
          />
        )}
      />
      <View style={styles.footer}>
        {error && <Text style={styles.error}>{error}</Text>}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Total ({totalQuantity} {totalQuantity === 1 ? 'item' : 'itens'})
          </Text>
          <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
        </View>
        <CustomButton title="Finalizar compra" onPress={handleCheckout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  listContent: { padding: 16 },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginTop: 14,
  },
  hint: { color: colors.muted, marginTop: 6, textAlign: 'center' },
  emptyButton: { alignSelf: 'stretch', marginTop: 20 },
  footer: {
    padding: 16,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  error: { color: colors.danger, textAlign: 'center', marginBottom: 10 },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  totalLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 22, fontWeight: '800', color: colors.primary },
  successHeader: { alignItems: 'center', marginVertical: 20 },
  successIcon: { fontSize: 56 },
  orderLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  orderName: { flex: 1, color: colors.text, marginRight: 10 },
  orderValue: { fontWeight: '700', color: colors.text },
});
