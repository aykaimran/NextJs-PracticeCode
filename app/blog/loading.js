export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <p className="text-lg animate-pulse">Loading blog posts...</p>
    </div>
  )
}

// This is a simple loading component that displays a message while the blog posts are being fetched. You can customize the styling and content as needed.
//special page that is not called manually. It is automatically rendered by Next.js when the blog page is loading. You can create a loading.js file in the app/blog directory and export a React component that will be displayed while the blog posts are being fetched.