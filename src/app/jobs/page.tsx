import Link from "next/link";

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            candid
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900">
              Log in
            </Link>
            <Link
              href="/register"
              className="text-sm bg-zinc-900 text-white rounded-lg py-2 px-4 hover:bg-zinc-800"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-zinc-900">Browse Jobs</h1>
        <p className="mt-2 text-zinc-600">
          Every job here has real salary ranges. No exceptions.
        </p>

        {/* Search & Filters */}
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search jobs..."
            className="flex-1 rounded-lg border border-zinc-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
          />
          <select className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-600">
            <option value="">Location type</option>
            <option value="REMOTE">Remote</option>
            <option value="HYBRID">Hybrid</option>
            <option value="ONSITE">On-site</option>
          </select>
          <select className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm text-zinc-600">
            <option value="">Experience</option>
            <option value="JUNIOR">Junior</option>
            <option value="MID">Mid</option>
            <option value="SENIOR">Senior</option>
            <option value="LEAD">Lead</option>
            <option value="EXECUTIVE">Executive</option>
          </select>
        </div>

        {/* Job list placeholder */}
        <div className="mt-8">
          <div className="bg-white rounded-xl border border-zinc-200 p-12 text-center">
            <p className="text-zinc-500">
              No jobs posted yet. Be the first company to post a transparent job.
            </p>
            <Link
              href="/register?role=company"
              className="mt-4 inline-block text-sm text-emerald-600 font-medium hover:underline"
            >
              Post a job →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
