export const colors = {
  primary: '#14532D', // verde escuro
  primaryDark: '#0F3D21',
  highlight: '#E3F1E7', // verde claro: fundo das imagens e etiquetas
  background: '#F4F8F5',
  card: '#FFFFFF',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#DCE8DF',
  promo: '#C2410C', // laranja, para a promoção se destacar no verde
  danger: '#DC2626',
};

export const formatPrice = (value) =>
  `R$ ${Number(value).toFixed(2).replace('.', ',')}`;
