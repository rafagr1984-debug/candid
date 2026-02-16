import Link from "next/link";

export default function CompanyDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            candid
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/company/jobs/new" className="text-sm text-zinc-600 hover:text-zinc-900">
              Post Job
            </Link>
            <Link href="/company/applications" className="text-sm text-zinc-600 hover:text-zinc-900">
              Applications
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">
              Company Dashboard
            </h1>
            <p className="mt-2 text-zinc-600">
              Manage your job postings and applications.
            </p>
          </div>
          <Link
            href="/company/jobs/new"
            className="bg-emerald-600 text-white rounded-lg py-2.5 px-6 text-sm font-medium hover:bg-emerald-700"
          >
            Post a job
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Active Jobs</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Total Applications</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">0</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Response Rate</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">100%</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-500">Health Score</p>
            <p className="text-3xl font-bold text-zinc-900 mt-2">--</p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl border border-zinc-200 p-6">
          <h2 className="text-lg font-semibold text-zinc-900">Recent Jobs</h2>
          <p className="mt-4 text-sm text-zinc-500">
            No jobs posted yet.{" "}
            <Link href="/company/jobs/new" className="text-emerald-600 hover:underline">
              Post your first job
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
