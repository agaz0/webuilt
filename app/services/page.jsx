export const metadata = {
  title: "Our Services",
  description: "Web development and backend services for businesses.",
};

export default function ServicesPage() {
  return (
    <section className="px-6 py-20 text-center">
      <h1 className="text-4xl font-bold mb-6">Our Services</h1>
      <ul className="space-y-3 text-gray-600">
        <li>Custom Web Applications</li>
        <li>Backend APIs (Java / Spring Boot)</li>
        <li>React & Next.js Frontend</li>
        <li>Maintenance & Support</li>
      </ul>
    </section>
  );
}
