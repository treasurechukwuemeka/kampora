
import Navbar from "@/components/Navbar";

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-[#F3F4F6]">
      <Navbar />

      <section className="px-8 py-12">
        <div className="mx-auto max-w-6xl">

          <p className="mb-3 font-semibold tracking-widest text-[#10B981]">
            KAMPORA ACCOMMODATION
          </p>

          <h1 className="mb-4 text-3xl font-bold text-[#0B2D6B] md:text-4xl">
            Property Details
          </h1>

          <p className="text-gray-600">
            Property reference: {id}
          </p>

        </div>
      </section>
    </main>
  );
}
