export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Black sidebar */}
      <div className="hidden lg:flex lg:w-1/2 bg-black flex-col justify-between p-12">
        <div>
          <h1 className="text-white text-lg font-light uppercase tracking-widest">
            Data Governance Pulse
          </h1>
        </div>
        <div className="text-gray-500">
          <p className="text-[10px] uppercase tracking-widest mb-4">
            Trust Architecture
          </p>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">
              AI-driven governance assessment platform
            </p>
            <p className="text-gray-500 text-xs">
              Glass Box assessments • Evidence-backed scoring • Forensic UI
            </p>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        {children}
      </div>
    </div>
  )
}
