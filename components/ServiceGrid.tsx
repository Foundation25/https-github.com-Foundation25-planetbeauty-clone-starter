import ServiceCard from './ServiceCard'
import { services } from '@/lib/services'

interface ServiceGridProps {
  limit?: number
  category?: string
}

export default function ServiceGrid({ limit, category }: ServiceGridProps) {
  let filteredServices = services

  if (category) {
    filteredServices = services.filter(s => s.category === category)
  }

  if (limit) {
    filteredServices = filteredServices.slice(0, limit)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredServices.map((service) => (
        <ServiceCard
          key={service.id}
          id={service.id}
          name={service.name}
          category={service.category}
          duration={service.duration}
          price={service.price}
          description={service.description}
          image={service.image}
          popular={service.popular}
        />
      ))}
    </div>
  )
}
