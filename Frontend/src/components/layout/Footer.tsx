export default function Footer() {
  return (
    <footer className="pt-20 pb-10 bg-white border-t border-slate-200">

      <div className="container-main">

        {/* Top Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-16">

          {/* Logo Section */}
          <div className="col-span-2">

            <h3 className="text-xl font-black mb-4 text-slate-900">
              Pixel Craft Memories
            </h3>

            <p className="text-slate-500 text-sm max-w-xs mb-6">
              Capture your special moments with professional event planning,
              photography and unforgettable experiences.
            </p>

            <div className="flex gap-4 text-slate-400">

              <span className="material-symbols-outlined">share</span>
              <span className="material-symbols-outlined">camera_alt</span>
              <span className="material-symbols-outlined">public</span>

            </div>

          </div>

          {/* Company */}
          <div>

            <h5 className="font-semibold mb-4 text-slate-900">Company</h5>

            <ul className="space-y-3 text-sm text-slate-500">
              <li className="hover:text-blue-700 transition-colors duration-200">About Us</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Careers</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Contact</li>
            </ul>

          </div>

          {/* Services */}
          <div>

            <h5 className="font-semibold mb-4 text-slate-900">Services</h5>

            <ul className="space-y-3 text-sm text-slate-500">
              <li className="hover:text-blue-700 transition-colors duration-200">Weddings</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Corporate Events</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Birthdays</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Photography</li>
            </ul>

          </div>

          {/* Support */}
          <div>

            <h5 className="font-semibold mb-4 text-slate-900">Support</h5>

            <ul className="space-y-3 text-sm text-slate-500">
              <li className="hover:text-blue-700 transition-colors duration-200">Help Center</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Privacy Policy</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Terms of Service</li>
            </ul>

          </div>

          {/* Download */}
          <div>

            <h5 className="font-semibold mb-4 text-slate-900">Download</h5>

            <ul className="space-y-3 text-sm text-slate-500">
              <li className="hover:text-blue-700 transition-colors duration-200">iOS App</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Android App</li>
              <li className="hover:text-blue-700 transition-colors duration-200">Web Dashboard</li>
            </ul>

          </div>

        </div>


        {/* Bottom Footer */}
        <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">

          <p>
            © 2026 Pixel Craft Memories. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-blue-700 transition-colors duration-200">Privacy Policy</span>
            <span className="hover:text-blue-700 transition-colors duration-200">Cookie Policy</span>
          </div>

        </div>

      </div>

    </footer>
  )
}