export default function Hero() {
  return (
    <section id="home" className="pt-20 pb-24 bg-white">
      <div className="container-main grid lg:grid-cols-2 gap-16 items-center">

        <div className="space-y-8">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs md:text-sm font-semibold ring-1 ring-blue-200">
            ✨ The Future of Event Planning
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900">
            Plan Your Perfect{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Event
            </span>{" "}
            in Minutes
          </h1>

          <p className="text-base md:text-lg text-slate-600 max-w-xl">
            Find trusted event planners, photographers, caterers, and decorators near you.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 rounded-full font-semibold text-sm md:text-base text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md shadow-blue-400/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              Book an Event
            </button>

            <button className="px-8 py-3 rounded-full font-semibold text-sm md:text-base border border-slate-300 text-slate-800 bg-white hover:bg-slate-50 hover:border-blue-400 hover:text-blue-700 transition-all duration-300">
              Explore Services
            </button>
          </div>

        </div>

        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-100 via-indigo-100 to-amber-100 blur-3xl rounded-[2.5rem]" />
          <img
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622"
            className="rounded-[2rem] shadow-2xl shadow-slate-300 ring-1 ring-slate-200 w-full object-cover aspect-[4/5] md:aspect-[5/4] hover:-translate-y-1 hover:shadow-[0_40px_120px_rgba(15,23,42,0.35)] transition-all duration-500"
          />
        </div>

      </div>
    </section>
  )
}