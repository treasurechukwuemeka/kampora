
export default function Hero() {
  return (
    <section className="bg-[#F3F4F6] px-8 py-20">

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

        {/* Left side */}
        <div>
          <p className="mb-4 font-semibold text-[#10B981]">
            EVERYTHING STUDENT LIFE, IN ONE PLACE.
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-[#0B2D6B] md:text-6xl">
            Your Student Life,
            <br />
            Made Easier.
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-8 text-gray-600">
            Find accommodation, connect with roommates,
            buy and sell student essentials, and connect
            with other students on your campus.
          </p>

          <a
  href="#explore"
  className="inline-block rounded-lg bg-[#10B981] px-7 py-3 font-semibold text-white hover:bg-emerald-600"
>
  Explore Kampora
</a>

        </div>


        {/* Right side */}
        <div className="rounded-3xl bg-[#0B2D6B] p-8 text-white shadow-xl">
          <p className="mb-6 text-lg font-semibold">
            Your campus. Your community.
          </p>

          
<div className="grid grid-cols-2 gap-4">
  <div className="rounded-xl bg-white p-5 text-[#0B2D6B]">
    <h3 className="font-bold">Accommodation</h3>
    <p className="mt-2 text-sm text-gray-600">
      Find apartments, hostels and roommates.
    </p>
  </div>

  <div className="rounded-xl bg-white p-5 text-[#0B2D6B]">
    <h3 className="font-bold">Marketplace</h3>
    <p className="mt-2 text-sm text-gray-600">
      Buy, sell and discover student services.
    </p>
  </div>

  <div className="rounded-xl bg-white p-5 text-[#0B2D6B]">
    <h3 className="font-bold">Lost & Found</h3>
    <p className="mt-2 text-sm text-gray-600">
      Report and recover lost belongings.
    </p>
  </div>

  <div className="rounded-xl bg-white p-5 text-[#0B2D6B]">
    <h3 className="font-bold">Student Community</h3>
    <p className="mt-2 text-sm text-gray-600">
      Connect and interact with other students.
    </p>
  </div>
</div>

        </div>

      </div>
    </section>
  );
}
