import Link from "next/link";

const blogs = [
  {
    slug: "why-nextjs-for-business",
    title: "Why Next.js Is Perfect for Business Websites",
    desc: "SEO, performance, and scalability explained.",
  },
  {
    slug: "react-vs-nextjs",
    title: "React vs Next.js – What Should You Choose?",
    desc: "A practical comparison for startups.",
  },
];

export default function BlogPage() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-12">Blog</h1>

      <div className="space-y-8">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            className="block border rounded-xl p-6 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {blog.title}
            </h2>
            <p className="text-gray-600">{blog.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
