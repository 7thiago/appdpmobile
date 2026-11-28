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
npx expo start
```

No Windows, se o PowerShell bloquear o comando (execução de scripts desabilitada), use `npm.cmd` e `npx.cmd`.

Depois, escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS). Celular e computador precisam estar na mesma rede Wi-Fi. Para emulador Android, pressione `a` no terminal.

## Funcionalidades

- **Onboarding:** logo, título "Bem-vindo", subtítulo e botão "Começar" fixo no rodapé.
- **Home:** lista horizontal de categorias macro (Comidas, Bebidas, Sobremesas) e micro categorias filtradas com `filter()`; grid de 2 colunas com `FlatList numColumns={2}`; badge de "Promoção" com preço em destaque.
- **Detalhe:** imagem, nome, descrição, preço e botão "Comprar" sempre visível, que abre um `Alert`.
- **Carrinho:** botão "Adicionar" no detalhe, contador no ícone da aba, aumentar/diminuir quantidade, remover item, total, e finalização da compra com `ActivityIndicator`, `axios.post` e resumo do pedido.
- **Lista da API:** `axios.get` dentro de `useEffect` (clientes de `jsonplaceholder/users`), junto com os pedidos feitos e os itens cadastrados no app, `FlatList` com `keyExtractor`, `ActivityIndicator` durante o carregamento, mensagem de erro amigável com botão "Tentar novamente", busca por nome ou conteúdo (não busca com o campo vazio) e mensagem "Nenhum item encontrado".
- **Cadastro:** formulário com validação, `axios.post`, atualização da lista após cadastrar (o item também aparece na Home, na categoria escolhida), limpeza do formulário e mensagem de sucesso/erro.
- **Extra:** exclusão de item com confirmação via `Alert` e `axios.delete`.

## Estrutura do projeto

```
App.js                 # navegação (Stack + Bottom Tabs)
components/            # CustomButton, CategoryItem, ProductCard, CartItem
screens/               # Onboarding, Home, Detail, Cart, ApiList, Register
context/PostsContext.js# clientes, pedidos e itens cadastrados
context/CartContext.js # estado compartilhado do carrinho
services/orders.js     # envio da compra (axios.post)
data/products.js       # dados fixos do cardápio
theme.js               # cores e formatação de preço
```

## Tecnologias

React Native, Expo, React Navigation, Axios, `useState`, `useEffect`, `StyleSheet`, Flexbox, `FlatList`, `ActivityIndicator`.

## Prints das telas

Prints feitos na versão web, em tamanho de celular.

| Onboarding | Home | Detalhe |
|---|---|---|
| ![Onboarding](screenshots/onboarding.png) | ![Home](screenshots/home.png) | ![Detalhe](screenshots/detalhe.png) |

| Carrinho | Compra realizada |
|---|---|
| ![Carrinho](screenshots/carrinho.png) | ![Compra realizada](screenshots/compra.png) |

| Lista da API | Cadastro |
|---|---|
| ![Lista da API](screenshots/api.png) | ![Cadastro](screenshots/cadastro.png) |
