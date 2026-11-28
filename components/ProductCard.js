import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors, formatPrice } from '../theme';

// Card de produto. Recebe o item e a largura via props.
export default function ProductCard({ item, onPress, width }) {
  return (
    <Pressable onPress={onPress} style={[styles.card, { width }]}>
      <View style={styles.imageBox}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        {item.promo && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Promoção</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        {item.promo && <Text style={styles.oldPrice}>{formatPrice(item.oldPrice)}</Text>}
        <Text style={[styles.price, item.promo && styles.pricePromo]}>
          {formatPrice(item.price)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  imageBox: {
    height: 110,
    backgroundColor: colors.highlight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 56 },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.promo,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  info: { padding: 10, minHeight: 78, justifyContent: 'space-between' },
  name: { fontSize: 14, fontWeight: '600', color: colors.text },
  oldPrice: { fontSize: 12, color: colors.muted, textDecorationLine: 'line-through' },
  price: { fontSize: 16, fontWeight: '800', color: colors.text },
  pricePromo: { color: colors.promo, fontSize: 18 },
});
