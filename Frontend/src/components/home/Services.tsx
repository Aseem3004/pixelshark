export default function Services() {

  const services = [
    {
      title: "Event Planning",
      desc: "Professional end-to-end planning tailored to your vision and budget.",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
      title: "Photography",
      desc: "Expert storytellers to capture every magical moment of your celebration.",
      img: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57"
    },
    {
      title: "Catering",
      desc: "Gourmet dining experiences crafted by top-tier local chefs.",
      img: "https://images.unsplash.com/photo-1555244162-803834f70033"
    },
    {
      title: "Decoration",
      desc: "Transform any space into a stunning masterpiece with our designers.",
      img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
    },
    {
      title: "Venue Booking",
      desc: "Exclusive access to the most sought-after locations in your city.",
      img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
    },
    {
      title: "Entertainment",
      desc: "DJs, live bands, and performers to keep the energy high all night.",
      img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
    }
  ]

  return (
    <section id="services" className="py-24 bg-gray-50">

      <div className="container-main">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black">
            Our Premium Services
          </h2>
          <p className="text-gray-500 mt-3">
            Everything you need to host an unforgettable experience
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-2xl transition duration-300 group"
            >

              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={service.img}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">

                <h3 className="font-bold text-lg mb-2">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm mb-4">
                  {service.desc}
                </p>

                <button className="text-blue-600 font-semibold hover:underline">
                  Explore →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}