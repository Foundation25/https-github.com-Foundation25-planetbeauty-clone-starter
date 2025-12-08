import ProductGrid from '@/components/ProductGrid'
import ServiceGrid from '@/components/ServiceGrid'
import Hero from '@/components/Hero'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
        <ProductGrid />
      </section>

      {/* Salon Services Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Salon Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Book expert beauty treatments from our team of professional stylists and estheticians
            </p>
          </div>
          <ServiceGrid limit={6} />
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-primary-700 transition"
            >
              View All Services & Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Look?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Shop premium beauty products or book a salon appointment today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-primary-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition"
            >
              Shop Products
            </Link>
            <Link
              href="/services#booking"
              className="bg-primary-700 text-white px-8 py-3 rounded-md font-semibold hover:bg-primary-800 transition border-2 border-white"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
