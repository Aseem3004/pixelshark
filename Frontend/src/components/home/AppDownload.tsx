export default function AppDownload() {
  return (
    <section className="py-24 bg-white">
      <div className="container-main">
        <div className="bg-blue-600 text-white border border-blue-500/70 rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(37,99,235,0.55)]">
          <div className="grid lg:grid-cols-2 items-center">
            {/* Text */}
            <div className="p-10 md:p-12 space-y-6">
              <h2 className="text-3xl md:text-4xl font-black">
                Plan events on the go
              </h2>
              <p className="text-blue-100">
                Download the Pixel Craft Memories app and manage bookings,
                connect with vendors, and plan your events anywhere.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="inline-flex items-center justify-center bg-black text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-lg shadow-black/50 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  App Store
                </button>
                <button className="inline-flex items-center justify-center bg-white text-blue-700 px-6 py-3 rounded-2xl text-sm font-semibold shadow-lg shadow-blue-500/40 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Google Play
                </button>
              </div>
            </div>
            {/* Phone Mockup */}
            <div className="flex justify-center py-10 lg:py-0">
              <img
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8"
                className="w-64 md:w-72 rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-slate-700/70"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}