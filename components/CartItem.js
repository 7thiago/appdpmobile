import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, formatPrice } from '../theme';

// Linha do carrinho. Recebe o produto, a quantidade e as ações via props.
export default function CartItem({ product, quantity, onIncrease, onDecrease, onRemove }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.unitPrice}>{formatPrice(product.price)} cada</Text>

        {/* Linha (row): controles de quantidade e subtotal */}
        <View style={styles.bottomRow}>
          <View style={styles.stepper}>
            <Pressable style={styles.stepButton} onPress={onDecrease} accessibilityLabel="Diminuir">
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable style={styles.stepButton} onPress={onIncrease} accessibilityLabel="Aumentar">
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
          <Text style={styles.subtotal}>{formatPrice(product.price * quantity)}</Text>
        </View>

        <Pressable onPress={onRemove} style={styles.removeButton}>
          <Text style={styles.removeText}>Remover</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 10,
  },
  imageBox: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: colors.highlight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  emoji: { fontSize: 34 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '700', color: colors.text },
  unitPrice: { fontSize: 13, color: colors.muted, marginTop: 2 },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  stepper: { flexDirection: 'row', alignItems: 'center' },
  stepButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 18, fontWeight: '800', color: colors.primary },
  quantity: { minWidth: 36, textAlign: 'center', fontSize: 16, fontWeight: '700' },
  subtotal: { fontSize: 16, fontWeight: '800', color: colors.text },
  removeButton: { alignSelf: 'flex-start', paddingTop: 10 },
  removeText: { color: colors.danger, fontWeight: '700', fontSize: 13 },
});
