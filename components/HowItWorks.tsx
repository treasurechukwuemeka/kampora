export default function HowItWorks() {
  return (
    <section className="bg-white px-8 py-20">

      <div className="mx-auto max-w-7xl text-center">

        <p className="mb-3 font-semibold text-[#10B981]">
          HOW IT WORKS
        </p>

        <h2 className="mb-4 text-3xl font-bold text-[#0B2D6B] md:text-4xl">
          Getting Started with Kampora Is Easy
        </h2>

        <p className="mx-auto max-w-2xl text-gray-600">
          Everything you need for student life, just a few steps away.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">

  {/* Step 1 */}
  <div className="rounded-2xl bg-[#F3F4F6] p-8">
    <div className="mb-5 text-4xl">👤</div>
    <h3 className="mb-3 text-xl font-bold text-[#0B2D6B]">
      1. Create Your Account
    </h3>
    <p className="leading-7 text-gray-600">
      Join Kampora and create your student profile to get started.
    </p>
  </div>

  {/* Step 2 */}
  <div className="rounded-2xl bg-[#F3F4F6] p-8">
    <div className="mb-5 text-4xl">🔍</div>
    <h3 className="mb-3 text-xl font-bold text-[#0B2D6B]">
      2. Explore and Discover
    </h3>
    <p className="leading-7 text-gray-600">
      Find accommodation, shop for essentials, discover services and explore your student community.
    </p>
  </div>

  {/* Step 3 */}
  <div className="rounded-2xl bg-[#F3F4F6] p-8">
    <div className="mb-5 text-4xl">🤝</div>
    <h3 className="mb-3 text-xl font-bold text-[#0B2D6B]">
      3. Connect and Get Things Done
    </h3>
    <p className="leading-7 text-gray-600">
      Connect with students, sellers and accommodation providers to get what you need.
    </p>
  </div>

</div>

      </div>

    </section>
  );
}