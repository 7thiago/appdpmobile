import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import CategoryItem from '../components/CategoryItem';
import ProductCard from '../components/ProductCard';
import { macroCategories, microCategories, products } from '../data/products';
import { usePosts } from '../context/PostsContext';
import { colors } from '../theme';

const PADDING = 16;
const GAP = 12;

// Converte um item cadastrado (formato da API) para o formato de produto do cardápio
const toProduct = (post) => {
  const micro = microCategories.find((m) => m.name === post.category);
  const similar = products.find((p) => p.microId === micro?.id);
  return {
    id: post.id,
    name: post.title,
    description: post.body,
    price: post.price,
    microId: micro?.id,
    emoji: similar?.emoji ?? '🍽️', // usa a "imagem" de um produto da mesma categoria
  };
};

export default function HomeScreen({ navigation }) {
  const [macroId, setMacroId] = useState(macroCategories[0].id);
  const [microId, setMicroId] = useState(null); // null = "Todos"
  const { width } = useWindowDimensions();
  const { createdPosts } = usePosts();

  // Cardápio = itens cadastrados no app + produtos fixos
  const menu = [...createdPosts.map(toProduct), ...products];

  // Largura do card calculada pela tela -> layout se ajusta a qualquer tamanho
  const cardWidth = (width - PADDING * 2 - GAP) / 2;

  // filter(): micro categorias da macro selecionada
  const micros = microCategories.filter((m) => m.macroId === macroId);
  const microIds = micros.map((m) => m.id);

  // filter(): produtos da macro (e da micro, se escolhida)
  const visibleProducts = menu.filter((p) =>
    microId ? p.microId === microId : microIds.includes(p.microId)
  );

  const selectMacro = (id) => {
    setMacroId(id);
    setMicroId(null);
  };

  const header = (
    <View>
      <FlatList
        horizontal
        data={macroCategories}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
        renderItem={({ item }) => (
          <CategoryItem
            label={item.name}
            selected={item.id === macroId}
            onPress={() => selectMacro(item.id)}
          />
        )}
      />
      <FlatList
        horizontal
        data={[{ id: null, name: 'Todos' }, ...micros]}
        keyExtractor={(item) => String(item.id)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
        renderItem={({ item }) => (
          <CategoryItem
            small
            label={item.name}
            selected={item.id === microId}
            onPress={() => setMicroId(item.id)}
          />
        )}
      />
    </View>
  );

  return (
    <FlatList
      style={styles.list}
      data={visibleProducts}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>Nenhum item nesta categoria.</Text>}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => (
        <ProductCard
          item={item}
          width={cardWidth}
          onPress={() => navigation.navigate('Detalhe', { product: item })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.background },
  content: { paddingBottom: 24 },
  chipsRow: { paddingHorizontal: PADDING, paddingVertical: 10 },
  // Linha (row) com os 2 cards lado a lado
  row: { paddingHorizontal: PADDING, justifyContent: 'space-between', marginBottom: GAP },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 32 },
});
