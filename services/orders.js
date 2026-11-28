import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Envia a compra para a API de teste (POST) e devolve o resumo do pedido.
// Usado pelo botão "Comprar" do Detalhe e pelo "Finalizar compra" do Carrinho.
export async function sendOrder(items, total) {
  await axios.post(
    API_URL,
    {
      title: 'Pedido Sabor Express',
      items: items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
      total,
      userId: 1,
    },
    { timeout: 10000 }
  );

  // A API de teste devolve sempre o mesmo id, então o número do pedido é gerado no app
  const number = String(Date.now()).slice(-6);

  return {
    id: `order-${number}`,
    type: 'order',
    number,
    items,
    total,
    title: `Pedido nº ${number}`,
    body: items.map((i) => `${i.quantity}x ${i.product.name}`).join(', '),
  };
}
