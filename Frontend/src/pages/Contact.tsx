export default function Contact() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-100 min-h-[80vh]">

      {/* Add proper top spacing below navbar */}
      <section className="container-main pt-32 pb-16">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black mb-3">
            Have Some Questions?
          </h1>

          <p className="text-gray-500 text-sm">
            📍 India | Pune — Pixel Craft Memories Office
          </p>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT */}
          <div className="flex justify-center">
            <div className="w-[280px] h-[220px] border-2 border-blue-400 rounded-2xl flex items-center justify-center bg-white shadow-md">
              <span className="text-6xl">📩</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-5 max-w-xl w-full mx-auto">

            <input
              type="text"
              placeholder="First Name"
              className="w-full px-5 py-3 rounded-full border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="text"
              placeholder="Last Name"
              className="w-full px-5 py-3 rounded-full border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="email"
              placeholder="What's your email?"
              className="w-full px-5 py-3 rounded-full border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              placeholder="Your questions..."
              rows={4}
              className="w-full px-5 py-3 rounded-2xl border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>

            <button className="w-full py-3 rounded-full text-white font-semibold bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
              SEND MESSAGE
            </button>

          </div>

        </div>

      </section>

    </div>
  )
}