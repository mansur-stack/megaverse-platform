export default function Home() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-extrabold">Welcome to Megaverse</h1>
      <p className="text-lg text-gray-200">
        This is a frontend starter (Next.js + Tailwind) with a futuristic blue-purple theme.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800 to-blue-700/60 ring-1 ring-white/10">
          <h3 className="font-bold">Education</h3>
          <p className="text-sm text-gray-200 mt-2">Courses, live lessons, and learning paths.</p>
        </div>
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800 to-blue-700/60 ring-1 ring-white/10">
          <h3 className="font-bold">Career</h3>
          <p className="text-sm text-gray-200 mt-2">Find remote work and freelance projects.</p>
        </div>
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800 to-blue-700/60 ring-1 ring-white/10">
          <h3 className="font-bold">Marketplace</h3>
          <p className="text-sm text-gray-200 mt-2">Buy, sell and use tokens for payments.</p>
        </div>
      </div>
    </section>
  )
}
