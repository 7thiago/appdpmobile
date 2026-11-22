import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Chip de categoria (usado para macro e micro categorias).
export default function CategoryItem({ label, selected, onPress, small = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, small && styles.chipSmall, selected && styles.chipSelected]}
    >
      <Text style={[styles.label, small && styles.labelSmall, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
  },
  chipSmall: { paddingHorizontal: 14, paddingVertical: 6 },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { color: colors.text, fontSize: 15, fontWeight: '600' },
  labelSmall: { fontSize: 13 },
  labelSelected: { color: '#fff' },
});
