import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">

        {/* Badge */}
        <span className="inline-block mb-6 text-sm font-semibold text-brand bg-blue-100 px-4 py-1 rounded-full">
          Web Development Agency
        </span>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
          We Build{" "}
          <span className="text-brand">Scalable</span>{" "}
          Web Applications for Business
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-lg">
          High-performance digital products using Next.js, Java,
          Spring Boot, and cloud-native architecture.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">

          {/* Primary CTA */}
          <a
            href="#contact"
            className="
              inline-flex items-center justify-center
              bg-brand text-white
              px-10 py-4
              rounded-xl
              font-semibold
              shadow-lg
              transition-all duration-200
              hover:bg-brandDark hover:shadow-xl hover:-translate-y-0.5
              focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2
            "
          >
            Get Free Consultation
          </a>
      

          {/* Secondary CTA */}
          <a
            href="#portfolio"
            className="
              inline-flex items-center justify-center
              px-10 py-4
              rounded-xl
              border border-gray-300
              font-semibold
              text-black
             
              bg-white
              hover:bg-gray-100
              transition
            "
          >
            View Work
          </a>




        </div>
      </div>
    </section>
  );
}
