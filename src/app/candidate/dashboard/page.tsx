import Link from "next/link";

export default function CandidateDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            candid
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/jobs" className="text-sm text-zinc-600 hover:text-zinc-900">
              Browse Jobs
            </Link>
            <Link href="/candidate/applications" className="text-sm text-zinc-600 hover:text-zinc-900">
              Applications
            </Link>
            <Link href="/candidate/profile" className="text-sm text-zinc-600 hover:text-zinc-900">
              Profile
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
        <p className="mt-2 text-zinc-600">
          Welcome back. Here&apos;s what&apos;s happening with your job search.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Active Applications</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Interviews Scheduled</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Profile Views</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl border border-zinc-200 p-6">
          <h2 className="text-lg font-semibold text-zinc-900">
            Recommended Jobs
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Complete your profile to get personalized job recommendations.
          </p>
          <Link
            href="/candidate/profile"
            className="mt-4 inline-block text-sm text-emerald-600 font-medium hover:underline"
          >
            Complete profile →
          </Link>
        </div>
      </main>
    </div>
  );
}
