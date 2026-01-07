export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-24 px-6 bg-gradient-to-b from-purple-50 to-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl font-semibold text-center mb-14 text-gray-900">
          Our Work
        </h2>

        {/* Portfolio Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Project 1 */}
          <div className="rounded-2xl bg-white p-6 border border-purple-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
            <h3 className="text-lg font-semibold mb-2">
              Real-Time Quiz Platform
            </h3>
            <p className="text-sm text-gray-600">
              Live quiz application with Spring Boot APIs, WebSocket support, and a React-based UI.
            </p>
          </div>

          {/* Project 2 */}
          <div className="rounded-2xl bg-white p-6 border border-purple-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
            <h3 className="text-lg font-semibold mb-2">
              Business Management System
            </h3>
            <p className="text-sm text-gray-600">
              Role-based dashboards, authentication, and analytics built for internal business operations.
            </p>
          </div>

          {/* Project 3 */}
          <div className="rounded-2xl bg-white p-6 border border-purple-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
            <h3 className="text-lg font-semibold mb-2">
              E-Commerce Web Application
            </h3>
            <p className="text-sm text-gray-600">
              Product catalog, secure checkout, and admin panel using React, Next.js, and REST APIs.
            </p>
          </div>

          {/* Project 4 */}
          <div className="rounded-2xl bg-white p-6 border border-purple-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
            <h3 className="text-lg font-semibold mb-2">
              SaaS Landing & Dashboard
            </h3>
            <p className="text-sm text-gray-600">
              High-conversion landing page with authenticated dashboard and subscription-ready architecture.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
