import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-light text-gray-900 mb-4">
          Data Governance Pulse
        </h1>
        <p className="text-gray-600 mb-8">
          AI-driven governance assessment platform
        </p>
        <Link
          href="/login"
          className="inline-flex items-center px-6 py-3 bg-black text-white text-[9px] uppercase tracking-wider font-medium hover:bg-gray-800 transition-colors duration-150"
        >
          Get Started
        </Link>
      </div>
    </main>
  )
}
