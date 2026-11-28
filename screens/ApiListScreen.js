import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import CustomButton from '../components/CustomButton';
import { usePosts } from '../context/PostsContext';
import { colors, formatPrice } from '../theme';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function ApiListScreen() {
  const { posts, setPosts, createdPosts, removePost } = usePosts();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [text, setText] = useState(''); // o que o usuário digita
  const [query, setQuery] = useState(''); // busca aplicada ao clicar em "Buscar"
  const [warning, setWarning] = useState(''); // aviso de campo vazio

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL, { params: { _limit: 20 }, timeout: 10000 });
      setPosts(response.data);
    } catch (e) {
      setError(
        e.response
          ? `O servidor respondeu com erro ${e.response.status}. Tente novamente.`
          : 'Não foi possível conectar. Verifique sua internet e tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  }, [setPosts]);

  // Busca os dados da API assim que a tela abre
  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleSearch = () => {
    // Campo vazio: não faz a busca, só avisa o usuário
    if (!text.trim()) {
      setWarning('Digite algo para buscar.');
      return;
    }
    setWarning('');
    setQuery(text.trim());
  };

  const handleChangeText = (value) => {
    setText(value);
    setWarning('');
    // Ao apagar o campo, a lista completa volta a aparecer
    if (!value.trim()) setQuery('');
  };

  // Itens cadastrados aparecem no topo, antes dos que vieram da API
  const allPosts = [...createdPosts, ...posts];

  const filtered = query
    ? allPosts.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
    : allPosts;

  const handleDelete = (item) => {
    Alert.alert('Excluir item', `Deseja excluir "${item.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            // Itens criados localmente (id string) não existem na API
            if (typeof item.id === 'number') {
              await axios.delete(`${API_URL}/${item.id}`);
            }
            removePost(item.id);
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir o item.');
          }
        },
      },
    ]);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.hint}>Carregando...</Text>
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <CustomButton title="Tentar novamente" onPress={loadPosts} style={styles.retry} />
        </View>
      );
    }
    return (
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum item encontrado</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemBody} numberOfLines={2}>
                {item.body}
              </Text>
              {item.category ? (
                <Text style={styles.itemMeta}>
                  {item.category} • {formatPrice(item.price)}
                </Text>
              ) : null}
            </View>
            <Text style={styles.delete} onPress={() => handleDelete(item)}>
              🗑️
            </Text>
          </View>
        )}
      />
    );
  };

  return (
    <View style={styles.container}>
      {/* Linha (row): campo de busca + botão */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Buscar por título..."
          value={text}
          onChangeText={handleChangeText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <CustomButton title="Buscar" onPress={handleSearch} style={styles.searchButton} />
      </View>
      {warning ? <Text style={styles.warning}>{warning}</Text> : null}
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginRight: 10,
    fontSize: 16,
  },
  searchButton: { minHeight: 50 },
  warning: { color: colors.danger, paddingHorizontal: 16, marginTop: -8, marginBottom: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  hint: { marginTop: 12, color: colors.muted },
  errorText: { color: colors.danger, textAlign: 'center', fontSize: 16, marginBottom: 16 },
  retry: { alignSelf: 'stretch' },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 32, fontSize: 16 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  itemBody: { fontSize: 13, color: colors.muted },
  itemMeta: { fontSize: 13, color: colors.primary, fontWeight: '700', marginTop: 4 },
  delete: { fontSize: 22, paddingLeft: 12 },
});
