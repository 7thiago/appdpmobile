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

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Converte um usuário da API para o formato usado na lista
const toClient = (user) => ({
  id: `client-${user.id}`,
  apiId: user.id,
  type: 'client',
  title: user.name,
  body: `${user.email.toLowerCase()}\n${user.address.city}`,
});

// Texto da etiqueta de cada tipo de registro
const labels = {
  order: 'Pedido',
  product: 'Item cadastrado',
  client: 'Cliente',
};

export default function ApiListScreen() {
  const { clients, setClients, createdPosts, orders, removeRecord } = usePosts();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [text, setText] = useState(''); // o que o usuário digita
  const [query, setQuery] = useState(''); // busca aplicada ao clicar em "Buscar"
  const [warning, setWarning] = useState(''); // aviso de campo vazio

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL, { timeout: 10000 });
      setClients(response.data.map(toClient));
    } catch (e) {
      setError(
        e.response
          ? `O servidor respondeu com erro ${e.response.status}. Tente novamente.`
          : 'Não foi possível conectar. Verifique sua internet e tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  }, [setClients]);

  // Busca os dados da API assim que a tela abre
  useEffect(() => {
    loadClients();
  }, [loadClients]);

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

  // Ordem da lista: pedidos, itens cadastrados e depois os clientes da API
  const allRecords = [
    ...orders,
    ...createdPosts.map((post) => ({ ...post, type: 'product' })),
    ...clients,
  ];

  const filtered = query
    ? allRecords.filter((r) =>
        `${r.title} ${r.body}`.toLowerCase().includes(query.toLowerCase())
      )
    : allRecords;

  const handleDelete = (item) => {
    Alert.alert('Excluir', `Deseja excluir "${item.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            // Só os clientes vieram da API; pedidos e cadastros existem apenas no app
            if (item.type === 'client') {
              await axios.delete(`${API_URL}/${item.apiId}`);
            }
            removeRecord(item.id);
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir.');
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
          <CustomButton title="Tentar novamente" onPress={loadClients} style={styles.retry} />
        </View>
      );
    }
    return (
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum item encontrado</Text>}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.itemText}>
              <Text style={[styles.badge, item.type === 'order' && styles.badgeOrder]}>
                {labels[item.type]}
              </Text>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemBody} numberOfLines={3}>
                {item.body}
              </Text>
              {item.type === 'order' && (
                <Text style={styles.itemMeta}>Total: {formatPrice(item.total)}</Text>
              )}
              {item.type === 'product' && (
                <Text style={styles.itemMeta}>
                  {item.category} • {formatPrice(item.price)}
                </Text>
              )}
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
          placeholder="Buscar..."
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
    minWidth: 0, // deixa o campo encolher em telas pequenas, sem empurrar o botão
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
  badge: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryDark,
    backgroundColor: colors.highlight,
    borderRadius: 6,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 6,
  },
  badgeOrder: { color: '#fff', backgroundColor: colors.promo },
  itemTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  itemBody: { fontSize: 13, color: colors.muted },
  itemMeta: { fontSize: 13, color: colors.primary, fontWeight: '700', marginTop: 4 },
  delete: { fontSize: 22, paddingLeft: 12 },
});
