async function getPosts() {
  return [
    { id: 1, slug: 'hello-world', title: 'Hello World', content: 'First post content' },
    { id: 2, slug: 'nextjs-guide', title: 'Next.js Guide', content: 'Learn Next.js step by step' },
    { id: 3, slug: 'mern-vs-next', title: 'MERN vs Next.js', content: 'Comparison article' }
  ]
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Blog</h1>

      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600">{post.content}</p>

            <a
              href={`/blog/${post.slug}`}
              className="text-blue-500 underline mt-2 inline-block"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}