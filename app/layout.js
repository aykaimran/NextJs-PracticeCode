import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'My App',
  description: 'Created with Next.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-gray-800 text-white p-4">
          This is on EVERY page
        </header>
        <nav className="p-4 bg-gray-100">
          <a href="/" className="mr-4">Home</a>
          <a href="/about" className="mr-4">About</a>
          <a href="/blog" className="mr-4">Blog</a>
          <a href="/dashboard" className="mr-4">Dashboard</a>
        </nav>
        <main className="container mx-auto p-4">{children}</main>
        <footer className="bg-gray-800 text-white p-4 text-center">
          Footer on EVERY page
        </footer>
      </body>
    </html>
  )
}