export default function CallToAction() {
  return (
    <section className="bg-[#0B2D6B] px-8 py-20 text-center text-white">

      <div className="mx-auto max-w-3xl">

        <h2 className="mb-6 text-3xl font-bold md:text-4xl">
          Your Campus Life Deserves to Be Easier.
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-200">
          Join Kampora and discover a better way to find accommodation,
          buy and sell student essentials, discover services and connect
          with students across universities.
        </p>

        <a
          href="/signup"
          className="inline-block rounded-lg bg-[#10B981] px-8 py-3 font-semibold text-white hover:bg-emerald-600"
        >
          Get Started
        </a>

      </div>

    </section>
  );
}