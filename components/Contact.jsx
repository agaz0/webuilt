export default function Contact() {
  return (
   <section id="contact" className="relative overflow-hidden py-28 px-6 mt-24">
  {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-500 to-purple-400" />

  {/* Soft wave overlay */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.25),transparent_60%)]" />
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.2),transparent_60%)]" />

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center text-white">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Let’s Build Something Great Together
    </h2>

    <p className="text-lg text-purple-100 mb-10">
      Have an idea? Let’s turn it into a powerful product.
    </p>

    <a
      href="/contact"
      className="inline-flex items-center justify-center px-10 py-4 rounded-full bg-white text-purple-700 font-semibold shadow-lg hover:bg-purple-50 hover:scale-105 transition"
    >
      Contact Us
    </a>
  </div>
</section>

  );
}
