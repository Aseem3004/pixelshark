export default function WhyChooseUs() {

  const features = [
    {
      title: "Verified Professionals",
      desc: "Background checked and skill-verified experts.",
      icon: "verified_user"
    },
    {
      title: "Transparent Pricing",
      desc: "No hidden costs. Pay exactly what you see.",
      icon: "payments"
    },
    {
      title: "Easy Booking",
      desc: "Simple and quick event booking process.",
      icon: "calendar_month"
    },
    {
      title: "Local Experts",
      desc: "Top professionals available near your location.",
      icon: "person_pin_circle"
    },
    {
      title: "Secure Payments",
      desc: "Safe and protected transactions for every booking.",
      icon: "shield_with_heart"
    }
  ]

  return (
    <section className="py-24 bg-blue-600 text-white">

      <div className="container-main">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-center">

          {features.map((feature, index) => (

            <div key={index} className="space-y-4 p-6 rounded-2xl bg-blue-500/20 border border-blue-200/40 shadow-md hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">

              <span className="material-symbols-outlined text-4xl text-amber-300">
                {feature.icon}
              </span>

              <h4 className="font-semibold text-lg">
                {feature.title}
              </h4>

              <p className="text-sm opacity-80">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}