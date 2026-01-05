const caseStudies = [
  {
    slug: "real-time-quiz-platform",
    title: "Real-Time Quiz Platform",
    summary:
      "Scalable backend system for real-time quizzes with admin dashboard.",
    tech: "Spring Boot, MongoDB, React",
  },
  {
    slug: "business-web-application",
    title: "Business Web Application",
    summary:
      "Custom web app to automate business workflows and reporting.",
    tech: "Next.js, Node.js, MongoDB",
  },
];

export default function CaseStudiesPage() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-12">
        Case Studies
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {caseStudies.map((cs) => (
          <a
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="border rounded-xl p-6 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {cs.title}
            </h2>
            <p className="text-gray-600 mb-4">
              {cs.summary}
            </p>
            <p className="text-sm font-medium text-blue-600">
              {cs.tech}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
