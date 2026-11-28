# Sabor Express 🍔

App de **delivery de comida** feito em React Native com Expo, para a disciplina **Programação para Dispositivos Móveis**.

## Integrante

| Nome | RA |
|------|----|
| Thiago Lopes Martins | 23016365-2 |

## Tema

Delivery de comida: o usuário vê o cardápio por categorias, abre o detalhe de um item, compra direto ou usa o carrinho, consulta uma lista com dados de uma API pública e cadastra novos itens.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org) 22.13 ou mais novo, na linha 22, ou 24.3 em diante (versão LTS recente).
- [Git](https://git-scm.com).
- App **Expo Go** atualizado no celular (o projeto usa o Expo SDK 58) ou um emulador Android/iOS.
- Uma conta gratuita no [Expo](https://expo.dev/signup).

### Passo a passo

```bash
git clone https://github.com/7thiago/appdpmobile.git
cd appdpmobile
npm install
npx expo login
npx expo start
```

1. Entre no Expo Go com a **mesma conta** usada no `npx expo login`.
2. Escaneie o QR code com o Expo Go (Android) ou com a câmera (iOS). Celular e computador precisam estar na mesma rede Wi-Fi.
3. Para usar um emulador Android, pressione `a` no terminal.

Para abrir no navegador, rode `npx expo start --web`. Na versão web os avisos (`Alert`) não aparecem.

No Windows, se o PowerShell bloquear o comando (execução de scripts desabilitada), use `npm.cmd` e `npx.cmd`.

## Funcionalidades

- **Onboarding:** logo, título "Bem-vindo", subtítulo e botão "Começar" fixo no rodapé.
- **Home:** lista horizontal de categorias macro (Comidas, Bebidas, Sobremesas) e micro categorias filtradas com `filter()`; grid de 2 colunas com `FlatList numColumns={2}`; badge de "Promoção" com preço em destaque.
- **Detalhe:** imagem, nome, descrição, preço e botões "Adicionar" e "Comprar" sempre visíveis. "Comprar" envia o pedido com `axios.post` e abre um `Alert` de item comprado.
- **Carrinho:** botão "Adicionar" no detalhe, contador no ícone da aba, aumentar/diminuir quantidade, remover item, total, e finalização da compra com `ActivityIndicator`, `axios.post` e resumo do pedido.
- **Lista da API:** `axios.get` dentro de `useEffect` (clientes de `jsonplaceholder/users`), junto com os pedidos feitos e os itens cadastrados no app, `FlatList` com `keyExtractor`, `ActivityIndicator` durante o carregamento, mensagem de erro amigável com botão "Tentar novamente", busca por nome ou conteúdo (não busca com o campo vazio) e mensagem "Nenhum item encontrado".
- **Cadastro:** formulário com validação, `axios.post`, atualização da lista após cadastrar (o item também aparece na Home, na categoria escolhida), limpeza do formulário e mensagem de sucesso/erro.
- **Extra:** exclusão na lista com confirmação via `Alert`; os clientes vindos da API são excluídos com `axios.delete`.

> A API usada (`jsonplaceholder`) é de testes e não salva dados: pedidos, itens cadastrados e carrinho ficam na memória e somem quando o app é recarregado.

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
