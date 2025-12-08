export interface Product {
  id: number
  name: string
  brand: string
  price: number
  image: string
  rating: number
  category: string
  description?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Hydrating Face Serum',
    brand: 'GlowLab',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Skincare',
    description: 'Intensive hydrating serum with hyaluronic acid for radiant skin'
  },
  {
    id: 2,
    name: 'Matte Lipstick Set',
    brand: 'VelvetGlam',
    price: 32.50,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Makeup',
    description: 'Long-lasting matte lipstick collection in 5 stunning shades'
  },
  {
    id: 3,
    name: 'Revitalizing Night Cream',
    brand: 'DreamGlow',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    rating: 4,
    category: 'Skincare',
    description: 'Nourishing night cream with retinol and vitamin C'
  },
  {
    id: 4,
    name: 'Eyeshadow Palette Pro',
    brand: 'ColorStudio',
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Makeup',
    description: '24 highly pigmented shades for endless eye looks'
  },
  {
    id: 5,
    name: 'Vitamin C Brightening Toner',
    brand: 'PureRadiance',
    price: 28.99,
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Skincare',
    description: 'Brightening toner with vitamin C and niacinamide'
  },
  {
    id: 6,
    name: 'Volume & Curl Mascara',
    brand: 'LashLuxe',
    price: 24.50,
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&h=400&fit=crop',
    rating: 4,
    category: 'Makeup',
    description: 'Volumizing mascara for dramatic lashes'
  },
  {
    id: 7,
    name: 'Anti-Aging Face Mask',
    brand: 'YouthBoost',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Skincare',
    description: 'Rejuvenating sheet mask with collagen and peptides'
  },
  {
    id: 8,
    name: 'HD Foundation',
    brand: 'FlawlessFinish',
    price: 38.99,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop',
    rating: 5,
    category: 'Makeup',
    description: 'Full coverage foundation with natural finish'
  },
]
