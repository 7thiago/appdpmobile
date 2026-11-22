import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import CustomButton from '../components/CustomButton';
import CategoryItem from '../components/CategoryItem';
import { usePosts } from '../context/PostsContext';
import { microCategories } from '../data/products';
import { colors } from '../theme';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function RegisterScreen({ navigation }) {
  const { addPost } = usePosts();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [sending, setSending] = useState(false);

  const clearForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setCategory('');
  };

  const handleSubmit = async () => {
    // Validação dos campos obrigatórios
    if (!name.trim() || !price.trim() || !description.trim() || !category) {
      Alert.alert('Campos obrigatórios', 'Preencha nome, preço, descrição e categoria.');
      return;
    }
    const numericPrice = Number(price.replace(',', '.'));
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      Alert.alert('Preço inválido', 'Informe um preço válido, por exemplo 19,90.');
      return;
    }

    setSending(true);
    try {
      const response = await axios.post(
        API_URL,
        { title: name.trim(), body: description.trim(), price: numericPrice, category, userId: 1 },
        { timeout: 10000 }
      );
      // A API de teste devolve sempre o mesmo id (101), então criamos um id local único
      addPost({ ...response.data, id: `local-${Date.now()}` });
      clearForm();
      Alert.alert('Sucesso!', 'Item cadastrado com sucesso.', [
        { text: 'Ver lista', onPress: () => navigation.navigate('Api') },
        { text: 'OK' },
      ]);
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível cadastrar o item. Tente novamente.');
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: X-Salada"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Preço (R$)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: 19,90"
          keyboardType="decimal-pad"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descreva o item"
          multiline
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Categoria</Text>
        <View style={styles.chips}>
          {microCategories.map((c) => (
            <View key={c.id} style={styles.chipWrap}>
              <CategoryItem
                small
                label={c.name}
                selected={category === c.name}
                onPress={() => setCategory(c.name)}
              />
            </View>
          ))}
        </View>

        <CustomButton
          title="Cadastrar"
          onPress={handleSubmit}
          loading={sending}
          style={styles.submit}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: 20 },
  label: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: { minHeight: 90, textAlignVertical: 'top' },
  // Linha que quebra para a próxima linha quando não cabe (row + wrap)
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
  chipWrap: { marginBottom: 8 },
  submit: { marginTop: 24 },
});
