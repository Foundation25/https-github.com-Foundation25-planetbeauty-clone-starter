import { Product } from './products'

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function getProductsByCategory(category: string): Product[] {
  // TODO: Implement category filtering
  // This would typically fetch from an API or database
  return []
}

export function searchProducts(query: string): Product[] {
  // TODO: Implement product search
  // This would typically search via an API
  return []
}
