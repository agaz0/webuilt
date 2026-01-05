export default function Problems() {
  return (
    <section className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            From Problems to <span className="text-brand">Solutions</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            We understand common challenges businesses face — and we fix them
            with a proven, scalable approach.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Problems */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-red-500">✕</span>
              Problems Businesses Face
            </h3>

            <ul className="space-y-4 text-muted">
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-lg">✕</span>
                Unreliable freelancers
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-lg">✕</span>
                Missed deadlines
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-lg">✕</span>
                Poor scalability
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 text-lg">✕</span>
                No post-delivery support
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="bg-brand/5 rounded-2xl p-8 border border-brand/20">
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-brand">✓</span>
              How We Solve Them
            </h3>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-brand text-lg">✓</span>
                Dedicated project handling
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand text-lg">✓</span>
                Clear milestones & timelines
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand text-lg">✓</span>
                Clean, scalable architecture
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand text-lg">✓</span>
                Long-term support & maintenance
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
