const steps = [
  "Requirement Discussion",
  "Planning & Estimation",
  "Development & Testing",
  "Delivery & Support",
];

export default function Process() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        How We Work
      </h2>
      <div className="grid md:grid-cols-4 gap-8">
  {steps.map((step, index) => (
    <div
      key={step}
      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="text-brand text-3xl font-bold mb-3">
        {index + 1}
      </div>
      <p className="font-semibold">{step}</p>
    </div>
  ))}
</div>
    </section>
  );
}
