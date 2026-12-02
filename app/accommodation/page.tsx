
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AccommodationPage() {
  return (
    <main>
      <Navbar />

      {/* Accommodation Hero Section */}
      <section className="bg-[#F3F4F6] px-8 py-20">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 font-semibold tracking-widest text-[#10B981]">
            KAMPORA ACCOMMODATION
          </p>

          <h1 className="mb-5 max-w-3xl text-4xl font-bold leading-tight text-[#0B2D6B] md:text-5xl">
            Find a Place You'll Love to Call Home.
          </h1>

          <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-600">
            Discover student hostels, apartments and shared spaces around
            your university. Find accommodation or connect with someone
            looking for a roommate.
          </p>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-lg bg-[#10B981] px-7 py-3 font-semibold text-white transition hover:bg-emerald-600">
              Find Accommodation
            </button>

            <button className="rounded-lg border border-[#0B2D6B] px-7 py-3 font-semibold text-[#0B2D6B] transition hover:bg-[#0B2D6B] hover:text-white">
              List Accommodation
            </button>

          </div>

        </div>

      </section>

      {/* Accommodation Search Section */}
      <section className="bg-white px-8 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="mb-8">
            <h2 className="mb-2 text-2xl font-bold text-[#0B2D6B]">
              Find Your Ideal Accommodation
            </h2>

            <p className="text-gray-600">
              Search for available places around your university.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 lg:grid-cols-4">

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                University
              </label>

              <input
                type="text"
                placeholder="e.g. FUTO"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-[#10B981]"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Location
              </label>

              <input
                type="text"
                placeholder="e.g. Ihiagwa"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-[#10B981]"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Accommodation Type
              </label>

              <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#10B981]">
                <option value="">All types</option>
                <option>Hostel</option>
                <option>Apartment</option>
                <option>Shared Space</option>
                <option>Self-contained</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Maximum Budget
              </label>

              <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-[#10B981]">
                <option value="">Any budget</option>
                <option>₦100,000</option>
                <option>₦200,000</option>
                <option>₦300,000</option>
                <option>₦500,000</option>
                <option>₦500,000+</option>
              </select>
            </div>

            <div className="md:col-span-2 lg:col-span-4">
              <button className="w-full rounded-lg bg-[#10B981] py-3 font-semibold text-white transition hover:bg-emerald-600">
                Search Accommodation
              </button>
            </div>

          </div>

        </div>

      </section>


      {/* Available Accommodation Listings */}
      <section className="bg-[#F3F4F6] px-8 py-16">

        <div className="mx-auto max-w-6xl">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="mb-2 font-semibold tracking-widest text-[#10B981]">
                EXPLORE PLACES
              </p>

              <h2 className="text-2xl font-bold text-[#0B2D6B] md:text-3xl">
                Available Accommodation
              </h2>

              <p className="mt-2 text-gray-600">
                Explore places that could become your next home.
              </p>
            </div>

            <button className="font-semibold text-[#0B2D6B] transition hover:text-[#10B981]">
              View All →
            </button>

          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

            {/* Property Card 1 */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
                  alt="Modern apartment interior"
                  className="h-56 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#10B981] px-3 py-1 text-sm font-semibold text-white">
                  Available
                </span>

              </div>

              <div className="p-5">

                <p className="mb-2 text-sm font-medium text-[#10B981]">
                  Apartment
                </p>

                <h3 className="mb-2 text-xl font-bold text-[#0B2D6B]">
                  Modern Student Apartment
                </h3>

                <p className="mb-4 text-sm text-gray-500">
                  Ihiagwa, Near FUTO
                </p>

                <div className="mb-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-[#0B2D6B]">
                    ₦250,000
                  </p>

                  <span className="text-sm text-gray-500">
                    Per year
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600">
                    2 Bedrooms · Water · Electricity
                  </p>
                </div>

                <Link
  href="/accommodation/1"
  className="mt-5 block w-full rounded-lg border border-[#0B2D6B] py-3 text-center font-semibold text-[#0B2D6B] transition hover:bg-[#0B2D6B] hover:text-white"
>
  View Details
</Link>
              </div>
            </div>

            {/* Property Card 2 */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"
                  alt="Furnished apartment bedroom"
                  className="h-56 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#10B981] px-3 py-1 text-sm font-semibold text-white">
                  Available
                </span>

              </div>

              <div className="p-5">

                <p className="mb-2 text-sm font-medium text-[#10B981]">
                  Shared Space
                </p>

                <h3 className="mb-2 text-xl font-bold text-[#0B2D6B]">
                  Furnished Shared Apartment
                </h3>

                <p className="mb-4 text-sm text-gray-500">
                  Eziobodo, Near FUTO
                </p>

                <div className="mb-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-[#0B2D6B]">
                    ₦120,000
                  </p>

                  <span className="text-sm text-gray-500">
                    Per year
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600">
                    Shared Kitchen · Water · Wardrobe
                  </p>
                </div>

                <button className="mt-5 w-full rounded-lg border border-[#0B2D6B] py-3 font-semibold text-[#0B2D6B] transition hover:bg-[#0B2D6B] hover:text-white">
                  View Details
                </button>

              </div>
            </div>

            {/* Property Card 3 */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
                  alt="Residential property exterior"
                  className="h-56 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                  Fully Booked
                </span>

              </div>

              <div className="p-5">

                <p className="mb-2 text-sm font-medium text-[#10B981]">
                  Apartment
                </p>

                <h3 className="mb-2 text-xl font-bold text-[#0B2D6B]">
                  Spacious Student Apartment
                </h3>

                <p className="mb-4 text-sm text-gray-500">
                  Umuchima, Near FUTO
                </p>

                <div className="mb-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-[#0B2D6B]">
                    ₦300,000
                  </p>

                  <span className="text-sm text-gray-500">
                    Per year
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600">
                    3 Bedrooms · Parking · Water
                  </p>
                </div>

                <button
                  disabled
                  className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-100 py-3 font-semibold text-gray-400"
                >
                  Currently Unavailable
                </button>

              </div>
            </div>

          </div>

        </div>

      </section>


    </main>
  );
}
