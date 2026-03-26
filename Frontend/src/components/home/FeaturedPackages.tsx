export default function FeaturedPackages() {

  const packages = [
    {
      title: "Elite Wedding",
      desc: "Planning, Decor, Catering, Photography",
      price: "$4,999",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552"
    },
    {
      title: "Birthday Bash",
      desc: "Venue Setup, Theme Decor, DJ",
      price: "$899",
      img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d"
    },
    {
      title: "Corporate Launch",
      desc: "AV Setup, Branding, Catering",
      price: "$2,499",
      img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
    },
    {
      title: "Pre Wedding Shoot",
      desc: "3 Locations, Drone Video, 50 Photos",
      price: "$1,200",
      img: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57"
    }
  ]


  return (
    <section id="packages" className="py-24 bg-white">

      <div className="container-main">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">

          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
              Featured Packages
            </h2>

            <p className="text-slate-500 mt-3">
              All-in-one solutions for popular events
            </p>
          </div>

          <button className="inline-flex items-center justify-center border border-blue-500 text-blue-600 px-6 py-3 rounded-full text-sm font-semibold bg-white hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-400/40 hover:-translate-y-0.5 transition-all duration-300">
            View All Packages
          </button>

        </div>


        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {packages.map((pkg, index) => (

            <div
              key={index}
              className="group bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >

              <div className="overflow-hidden">
                <img
                  src={pkg.img}
                  className="h-48 w-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-3">

                <h3 className="font-semibold text-lg text-slate-900">
                  {pkg.title}
                </h3>

                <p className="text-slate-600 text-sm">
                  {pkg.desc}
                </p>

                <div className="flex justify-between items-center pt-2">

                  <span className="text-blue-600 font-semibold text-xl">
                    {pkg.price}
                  </span>

                  <button className="bg-blue-50 text-blue-600 px-3 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
                    →
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}