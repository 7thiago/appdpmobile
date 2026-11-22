# Sabor Express 🍔

App de **delivery de comida** feito em React Native com Expo, para a disciplina **Programação para Dispositivos Móveis**.

## Integrante

| Nome | RA |
|------|----|
| Thiago Lopes Martins | 23016365-2 |

## Tema

Delivery de comida: o usuário vê o cardápio por categorias, abre o detalhe de um item, consulta uma lista vinda de uma API pública e cadastra novos itens.

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) (versão LTS) e o app **Expo Go** no celular (ou um emulador Android/iOS).

```bash
npm install
npx expo install --fix   # alinha as versões das bibliotecas com o SDK do Expo
npx expo start
```

Depois, escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS). Celular e computador precisam estar na mesma rede Wi-Fi. Para emulador Android, pressione `a` no terminal.

## Funcionalidades

- **Onboarding:** logo, título "Bem-vindo", subtítulo e botão "Começar" fixo no rodapé.
- **Home:** lista horizontal de categorias macro (Comidas, Bebidas, Sobremesas) e micro categorias filtradas com `filter()`; grid de 2 colunas com `FlatList numColumns={2}`; badge de "Promoção" com preço em destaque.
- **Detalhe:** imagem, nome, descrição, preço e botão "Comprar" sempre visível, que abre um `Alert`.
- **Lista da API:** `axios.get` dentro de `useEffect` (jsonplaceholder), `FlatList` com `keyExtractor`, `ActivityIndicator` durante o carregamento, mensagem de erro amigável com botão "Tentar novamente", busca por título e mensagem "Nenhum item encontrado".
- **Cadastro:** formulário com validação, `axios.post`, atualização da lista após cadastrar, limpeza do formulário e mensagem de sucesso/erro.
- **Extra:** exclusão de item com confirmação via `Alert` e `axios.delete`.

## Estrutura do projeto

```
App.js                 # navegação (Stack + Bottom Tabs)
components/            # CustomButton, CategoryItem, ProductCard
screens/               # Onboarding, Home, Detail, ApiList, Register
context/PostsContext.js# estado compartilhado da lista da API
data/products.js       # dados fixos do cardápio
theme.js               # cores e formatação de preço
```

## Tecnologias

React Native, Expo, React Navigation, Axios, `useState`, `useEffect`, `StyleSheet`, Flexbox, `FlatList`, `ActivityIndicator`.

## Prints das telas

_Adicione aqui os prints (pasta `screenshots/`):_

| Onboarding | Home | Detalhe |
|---|---|---|
| ![](screenshots/onboarding.png) | ![](screenshots/home.png) | ![](screenshots/detalhe.png) |

| Lista da API | Cadastro |
|---|---|
| ![](screenshots/api.png) | ![](screenshots/cadastro.png) |
