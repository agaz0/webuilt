export default function Portfolio() {
  return (
    <section className="px-6 py-20">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Work
      </h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        <div className="border p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Real-Time Quiz Platform</h3>
          <p className="text-gray-600 text-sm">
            Spring Boot backend with React frontend.
          </p>
        </div>
        <div className="border p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Business Web App</h3>
          <p className="text-gray-600 text-sm">
            Custom dashboards & authentication.
          </p>
        </div>
      </div>
    </section>
  );
}
