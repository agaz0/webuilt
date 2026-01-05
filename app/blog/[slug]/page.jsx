export default async function BlogDetail({ params }) {
  const { slug } = await params;

  const title = slug.split("-").join(" ");

  return (
    <article className="py-24 px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 capitalize">
        {title}
      </h1>

      <p className="text-gray-600 leading-relaxed">
        This is a sample blog post content.
        <br />
        You can later load real content from Markdown or a CMS.
      </p>
    </article>
  );
}
