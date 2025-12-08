'use client'

import Image from 'next/image'

interface ServiceCardProps {
  id: number
  name: string
  category: string
  duration: number
  price: number
  description: string
  image: string
  popular?: boolean
}

export default function ServiceCard({ 
  id, 
  name, 
  category, 
  duration, 
  price, 
  description, 
  image, 
  popular 
}: ServiceCardProps) {
  const handleBooking = () => {
    // Placeholder for booking functionality - integrate with your booking system
    alert(`Ready to book: ${name}`)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-56 bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
        {popular && (
          <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Popular
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
            {category}
          </span>
          <span className="text-sm text-gray-500">{duration} min</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Starting at</p>
            <p className="text-2xl font-bold text-primary-600">${price.toFixed(2)}</p>
          </div>
          <button
            onClick={handleBooking}
            className="bg-primary-600 text-white px-6 py-2.5 rounded-md hover:bg-primary-700 transition text-sm font-semibold"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}
