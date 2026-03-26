export default function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d",
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
  ]

  return (
    <section id="gallery" className="py-24 bg-white">

      <div className="container-main">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            Event Gallery
          </h2>

          <p className="text-slate-500 mt-3">
            Beautiful moments captured from our events
          </p>

        </div>


        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((img, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 bg-white"
            >

              <img
                src={img}
                className="w-full h-64 object-cover transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-500"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}