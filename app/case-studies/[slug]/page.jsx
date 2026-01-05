const caseStudies = {
  "real-time-quiz-platform": {
    title: "Real-Time Quiz Platform",
    problem:
      "The client needed a scalable system to host real-time quizzes with thousands of concurrent users.",
    solution:
      "We designed a Spring Boot backend with MongoDB, real-time APIs, and an admin dashboard for quiz management.",
    result:
      "The platform handled 10,000+ users smoothly with low latency.",
    tech: "Spring Boot, MongoDB, React",
  },

  "business-web-application": {
    title: "Business Web Application",
    problem:
      "Manual processes were slowing down operations and causing data inconsistency.",
    solution:
      "We built a custom web application with dashboards, authentication, and automated workflows.",
    result:
      "Operational efficiency improved by over 60%.",
    tech: "Next.js, Node.js, MongoDB",
  },
};

export default function CaseStudyDetail({ params }) {
  const data = caseStudies[params.slug];

  if (!data) {
    return (
      <section className="py-24 px-6 text-center">
        <h1 className="text-3xl font-bold">Case study not found</h1>
      </section>
    );
  }

  return (
    <article className="py-24 px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">
        {data.title}
      </h1>

      <div className="space-y-6 text-gray-700">
        <p>
          <strong>Problem:</strong> {data.problem}
        </p>
        <p>
          <strong>Solution:</strong> {data.solution}
        </p>
        <p>
          <strong>Result:</strong> {data.result}
        </p>
        <p>
          <strong>Tech Stack:</strong> {data.tech}
        </p>
      </div>
    </article>
  );
}
