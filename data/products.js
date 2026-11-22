// Dados fixos usados na Home e no Detalhe (categorias macro -> micro -> produtos)

export const macroCategories = [
  { id: 'comidas', name: 'Comidas' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'sobremesas', name: 'Sobremesas' },
];

export const microCategories = [
  { id: 'lanches', name: 'Lanches', macroId: 'comidas' },
  { id: 'pizzas', name: 'Pizzas', macroId: 'comidas' },
  { id: 'porcoes', name: 'Porções', macroId: 'comidas' },
  { id: 'refrigerantes', name: 'Refrigerantes', macroId: 'bebidas' },
  { id: 'sucos', name: 'Sucos', macroId: 'bebidas' },
  { id: 'doces', name: 'Doces', macroId: 'sobremesas' },
  { id: 'sorvetes', name: 'Sorvetes', macroId: 'sobremesas' },
];

export const products = [
  { id: 1, name: 'X-Burger Clássico', microId: 'lanches', emoji: '🍔', price: 24.9, description: 'Pão brioche, hambúrguer artesanal de 150g, queijo cheddar, alface e tomate.' },
  { id: 2, name: 'X-Bacon Duplo', microId: 'lanches', emoji: '🥓', price: 32.9, oldPrice: 38.9, promo: true, description: 'Dois hambúrgueres, muito bacon crocante, cheddar e molho especial da casa.' },
  { id: 3, name: 'Hot Dog Completo', microId: 'lanches', emoji: '🌭', price: 16.5, description: 'Salsicha, purê, vinagrete, batata palha e molho.' },
  { id: 4, name: 'Pizza Margherita', microId: 'pizzas', emoji: '🍕', price: 45.0, description: 'Molho de tomate, mussarela, tomate fresco e manjericão. 8 fatias.' },
  { id: 5, name: 'Pizza Calabresa', microId: 'pizzas', emoji: '🍕', price: 49.9, oldPrice: 56.9, promo: true, description: 'Calabresa fatiada, cebola e azeitonas pretas. 8 fatias.' },
  { id: 6, name: 'Batata Frita', microId: 'porcoes', emoji: '🍟', price: 19.9, description: 'Porção crocante de batata frita com sal e orégano.' },
  { id: 7, name: 'Onion Rings', microId: 'porcoes', emoji: '🧅', price: 22.9, description: 'Anéis de cebola empanados com molho barbecue.' },
  { id: 8, name: 'Coca-Cola 350ml', microId: 'refrigerantes', emoji: '🥤', price: 6.5, description: 'Lata gelada de 350ml.' },
  { id: 9, name: 'Guaraná 2L', microId: 'refrigerantes', emoji: '🥤', price: 11.9, oldPrice: 13.9, promo: true, description: 'Garrafa de 2 litros, ideal para dividir.' },
  { id: 10, name: 'Suco de Laranja', microId: 'sucos', emoji: '🍊', price: 9.9, description: 'Suco natural de laranja, 500ml, sem açúcar.' },
  { id: 11, name: 'Suco de Maracujá', microId: 'sucos', emoji: '🧃', price: 9.9, description: 'Suco natural de maracujá, 500ml.' },
  { id: 12, name: 'Brownie com Sorvete', microId: 'doces', emoji: '🍫', price: 18.9, description: 'Brownie quentinho de chocolate com bola de sorvete de creme.' },
  { id: 13, name: 'Pudim de Leite', microId: 'doces', emoji: '🍮', price: 12.0, description: 'Pudim cremoso de leite condensado com calda de caramelo.' },
  { id: 14, name: 'Sorvete 2 Bolas', microId: 'sorvetes', emoji: '🍨', price: 14.9, oldPrice: 17.9, promo: true, description: 'Duas bolas de sorvete à escolha com cobertura.' },
  { id: 15, name: 'Açaí 500ml', microId: 'sorvetes', emoji: '🫐', price: 21.9, description: 'Açaí batido com banana, granola e leite condensado.' },
];
