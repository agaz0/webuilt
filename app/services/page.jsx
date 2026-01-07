import  ServiceCard  from "@/components/ServiceCard";

export const metadata = {
  title: "Our Services",
  description: "Web development and backend services for businesses.",
};

export default function ServicesPage() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h1 className="text-4xl font-bold mb-6">
          Our Services
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-left mt-12">
          <ServiceCard
            title="Custom Web Applications"
            desc="Scalable web applications built for business growth."
          />
          <ServiceCard
            title="Backend APIs"
            desc="Secure REST APIs using Java & Spring Boot."
          />
          <ServiceCard
            title="React & Next.js Frontend"
            desc="Fast, modern, SEO-friendly UI."
          />
          <ServiceCard
            title="Maintenance & Support"
            desc="Long-term updates and technical support."
          />
        </div>

      </div>
    </section>
  );
}
