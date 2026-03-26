export default function CTA() {
  return (
    <section className="py-32 bg-blue-700 text-center text-white">

      <div className="max-w-3xl mx-auto px-6 space-y-8">

        <h2 className="text-4xl md:text-5xl font-black tracking-tight">
          Ready to Plan Your Event?
        </h2>

        <p className="text-slate-400">
          Join thousands of hosts making their dream events a reality.
        </p>

        <button className="inline-flex items-center justify-center bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-amber-400 px-10 py-4 rounded-full text-base md:text-lg font-semibold shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          Get Started
        </button>

      </div>

    </section>
  )
}