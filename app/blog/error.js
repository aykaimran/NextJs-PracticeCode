'use client'

export default function Error({ error, reset }) { //what is this error and reset?
  return (
    <div className="text-center p-6">
      <h2 className="text-xl font-bold text-red-600">Something went wrong!</h2>
      <p className="my-2">{error.message}</p>

      <button
        onClick={() => reset()}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
      >
        Try Again
      </button>
    </div>
  )
}

// This is a special error component that is automatically rendered by Next.js when an error occurs in the blog page or its child components. You can create an error.js file in the app/blog directory and export a React component that will be displayed when an error is thrown. The component receives an error object and a reset function as props, which you can use to display the error message and provide a way for users to retry the action that caused the error.