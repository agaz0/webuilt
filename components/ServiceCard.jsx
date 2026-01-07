export default function ServiceCard({ title, desc }) {
  return (
    <div className="rounded-2xl p-6 bg-white/70 backdrop-blur border border-purple-100 hover:shadow-lg hover:-translate-y-1 transition">
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}
