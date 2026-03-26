export default function About() {
  return (
    <div className="pt-24">

      {/* HERO */}
      <section className="py-16">
        <div className="container-main grid lg:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <h1 className="text-5xl font-black leading-tight mb-6">
              Bringing Your Vision to Life with Expertise and Dedication
            </h1>

            <p className="text-gray-600 text-lg">
              At Pixel Craft Memories, we specialize in creating unforgettable
              experiences through professional event planning and photography.
              From weddings to corporate events, we turn your ideas into reality.
            </p>
          </div>

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              className="rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>


      {/* STATS */}
      <section className="py-12">
        <div className="container-main">

          <div className="bg-gray-100 rounded-2xl p-8 grid grid-cols-2 md:grid-cols-5 gap-6 text-center">

            <div>
              <h3 className="text-2xl font-bold">100+</h3>
              <p className="text-gray-500 text-sm">Events Completed</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">15+</h3>
              <p className="text-gray-500 text-sm">Expert Team</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">60+</h3>
              <p className="text-gray-500 text-sm">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">30+</h3>
              <p className="text-gray-500 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">25+</h3>
              <p className="text-gray-500 text-sm">Vendors</p>
            </div>

          </div>

        </div>
      </section>


      {/* OUR STORY */}
      <section className="py-20">
        <div className="container-main text-center max-w-3xl">

          <h2 className="text-3xl font-black mb-6">
            Our Journey
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Pixel Craft Memories was founded with a passion for capturing
            moments that matter. Over the years, we have worked with clients
            across various industries, delivering high-quality event experiences
            and photography services.
            <br /><br />
            Our mission is to make event planning simple, efficient, and
            memorable for everyone.
          </p>

        </div>
      </section>


      {/* WHY CHOOSE US (SHORT VERSION) */}
      <section className="py-20 bg-gray-50">
        <div className="container-main grid md:grid-cols-3 gap-10 text-center">

          <div>
            <h4 className="font-bold mb-2">Professional Team</h4>
            <p className="text-gray-500 text-sm">
              Skilled experts dedicated to your event success.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Creative Execution</h4>
            <p className="text-gray-500 text-sm">
              Unique ideas brought to life with perfection.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-2">Customer Focused</h4>
            <p className="text-gray-500 text-sm">
              Your satisfaction is our top priority.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}