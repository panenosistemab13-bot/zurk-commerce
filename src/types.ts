export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export interface AppProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Productivity' | 'Design' | 'Development' | 'Games' | 'AI';
  image: string;
  rating: number;
  reviews: number;
  isFeatured?: boolean;
}

export interface CartItem extends AppProduct {
  quantity: number;
}
