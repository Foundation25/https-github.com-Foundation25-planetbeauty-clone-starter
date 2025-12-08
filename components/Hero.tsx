export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary-50 to-primary-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover Your Beauty
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Premium beauty products curated just for you. Shop the latest trends in skincare, makeup, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-primary-700 transition">
              Shop Now
            </button>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-50 transition border-2 border-primary-600">
              Explore Brands
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
