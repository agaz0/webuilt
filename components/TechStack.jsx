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
    <section className="py-20 bg-gray-50 px-6 text-center">
      <h2 className="text-3xl font-bold mb-8">Tech Stack</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {tech.map((t) => (
          <span
            key={t}
            className="px-5 py-2 border rounded-full bg-white text-sm"
          >
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}
