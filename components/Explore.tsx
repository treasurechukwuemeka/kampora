

const features = [
  {
    title: "Accommodation",
    description:
      "Looking for a place to stay? Discover student hostels, apartments and shared spaces. Find compatible roommates, list available rooms and manage your accommodation listings all in one place.",
    icon: "🏠",
  },
  {
    title: "Student Marketplace",
    description:
      "Buy and sell textbooks, electronics, clothes and other student essentials. Discover services like tutoring, laundry, photography and graphic design, or advertise your own products and skills.",
    icon: "🛍️",
  },
  {
    title: "Lost & Found",
    description:
      "Lost something on campus? Report missing belongings, browse items other students have found, post found items and connect with people who can help reunite you with your possessions.",
    icon: "🔎",
  },
  {
    title: "Student Community",
    description:
      "Connect with students across different universities. Ask questions, share experiences, participate in campus discussions, discover student events and build meaningful connections.",
    icon: "🎓",
  },
];


export default function Explore() {
  return (
    <section id="explore" className="bg-white px-8 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-[#10B981]">
            EXPLORE KAMPORA
          </p>

          <h2 className="mb-4 text-3xl font-bold text-[#0B2D6B] md:text-4xl">
            Everything You Need as a Student
          </h2>

          <p className="mx-auto max-w-2xl text-gray-600">
            From finding a place to stay to connecting with other students,
            Kampora makes student life easier.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 text-4xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#0B2D6B]">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-600">
                {feature.description}
              </p>

              <p className="mt-5 font-semibold text-[#10B981]">
                Explore →
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
