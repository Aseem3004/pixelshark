export default function HowItWorks() {

  const steps = [
    {
      title: "Choose Your Event",
      desc: "Select the type of event and basic requirements.",
      icon: "search",
      number: "1"
    },
    {
      title: "Compare Professionals",
      desc: "Review portfolios, prices, and verified ratings.",
      icon: "compare_arrows",
      number: "2"
    },
    {
      title: "Book Instantly",
      desc: "Secure your date with a simple down payment.",
      icon: "flash_on",
      number: "3"
    },
    {
      title: "Enjoy Your Event",
      desc: "Relax while our professionals handle the details.",
      icon: "mood",
      number: "4"
    }
  ]

  return (
    <section id="how-it-works" className="py-24 bg-slate-50">

      <div className="container-main">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            How It Works
          </h2>

          <p className="text-slate-500 mt-3">
            Book your event in four easy steps
          </p>
        </div>


        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step, index) => (

            <div
              key={index}
              className="relative p-8 bg-white rounded-2xl border border-slate-100 hover:border-blue-400/70 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >

              {/* Big number */}
              <span className="absolute -top-6 right-4 text-6xl font-black text-slate-100">
                {step.number}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined">
                  {step.icon}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-2 text-slate-900">
                {step.title}
              </h3>

              <p className="text-slate-600 text-sm">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}