export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function getProductsByCategory(category: string) {
  // This would typically fetch from an API or database
  return []
}

export function searchProducts(query: string) {
  // This would typically search via an API
  return []
}
