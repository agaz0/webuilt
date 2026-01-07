const steps = [
  {
    title: "Requirement Discussion",
    desc: "We understand your business goals, ideas, and technical needs.",
  },
  {
    title: "Planning & Estimation",
    desc: "Clear architecture, timelines, and cost with full transparency.",
  },
  {
    title: "Development & Testing",
    desc: "Clean, scalable development with continuous testing.",
  },
  {
    title: "Delivery & Support",
    desc: "Smooth deployment with long-term maintenance and support.",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl font-semibold text-center mb-16 text-gray-900">
          How We Work
        </h2>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl bg-white p-6 border border-purple-100 shadow-sm hover:shadow-md transition"
            >
              <div className="text-purple-600 text-3xl font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
