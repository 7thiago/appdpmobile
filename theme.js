export const colors = {
  primary: '#E8590C',
  primaryDark: '#C2410C',
  background: '#FFF8F3',
  card: '#FFFFFF',
  text: '#222222',
  muted: '#6B7280',
  border: '#F1E3D8',
  promo: '#16A34A',
  danger: '#DC2626',
};

export const formatPrice = (value) =>
  `R$ ${Number(value).toFixed(2).replace('.', ',')}`;
