export default function Testimonials() {

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Wedding Client",
      text: "Pixel Craft Memories captured our wedding perfectly. Every photo tells a beautiful story."
    },
    {
      name: "Michael Lee",
      role: "Corporate Event",
      text: "Professional team and amazing event coverage. Highly recommended for corporate events."
    },
    {
      name: "Emily Davis",
      role: "Birthday Event",
      text: "They made my birthday event unforgettable with stunning photography and great service."
    }
  ]

  return (
    <section className="py-24 bg-slate-50">

      <div className="container-main">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            What Our Clients Say
          </h2>

          <p className="text-slate-500 mt-3">
            Trusted by hundreds of happy clients
          </p>

        </div>


        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {testimonials.map((t, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >

              <p className="text-slate-600 mb-6">
                "{t.text}"
              </p>

              <div>

                <h4 className="font-semibold text-slate-900">
                  {t.name}
                </h4>

                <p className="text-sm text-slate-500">
                  {t.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}