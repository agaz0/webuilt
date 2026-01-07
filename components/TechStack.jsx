const tech = [
  "React",
  "Next.js",
  "Java",
  "Spring Boot",
  "MongoDB",
  "MySQL",
  "AWS",
  "Docker",
];

export default function TechStack() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-14 text-gray-900">
          Tech Stack
        </h2>

        {/* Tech Pills */}
        <div className="flex flex-wrap justify-center gap-4">
          {tech.map((t) => (
            <span
              key={t}
              className="px-6 py-2 rounded-full bg-white border border-purple-200 text-sm font-medium text-gray-700 shadow-sm hover:bg-purple-600 hover:text-white hover:border-purple-600 transition"
            >
              {t}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
