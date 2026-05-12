// Fake DB
const posts = [
  { slug: 'hello-world', title: 'Hello World', content: 'This is the first blog post' },
  { slug: 'nextjs-guide', title: 'Next.js Guide', content: 'Learn Next.js easily' },
  { slug: 'mern-vs-next', title: 'MERN vs Next.js', content: 'Detailed comparison' }
]

// Simulate fetching one post
async function getPost(slug) {
  return posts.find(p => p.slug === slug)
}

export default async function BlogPostPage({ params, searchParams }) {
  const { slug } = await params
  const { edit } = searchParams

  const post = await getPost(slug)

  // Handle not found
  if (!post) {
    return <div className="text-red-500">Post not found</div>
  }

  return (
    <article>
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>

      <p className="text-gray-700 mb-4">{post.content}</p>

      {edit && (
        <div className="bg-yellow-100 p-2 rounded">
          ✏️ Edit Mode Active
        </div>
      )}

      <a href="/blog" className="text-blue-500 underline mt-4 inline-block">
        ← Back to Blog
      </a>
    </article>
  )
}