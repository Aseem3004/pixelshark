export default function Partner() {
  return (
    <section id="partner" className="py-24 bg-white">

      <div className="container-main">

        <div className="flex flex-col lg:flex-row items-center gap-10 p-10 md:p-12 border border-blue-100 rounded-3xl bg-blue-50 shadow-md">

          <div className="flex-1 space-y-4">

            <h2 className="text-3xl font-black text-slate-900">
              Are you an Event Professional?
            </h2>

            <p className="text-slate-600">
              Join Pixel Craft Memories and grow your business by connecting
              with clients looking for event planners, photographers,
              decorators, and more.
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md shadow-blue-400/40 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
              Become a Partner
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}