import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <span className="text-xl font-bold tracking-tight">candid</span>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="text-sm text-zinc-600 hover:text-zinc-900 py-2 px-4"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="text-sm bg-zinc-900 text-white rounded-lg py-2 px-4 hover:bg-zinc-800"
          >
            Sign up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
            The job portal that
            <br />
            <span className="text-emerald-600">works for you.</span>
          </h1>
          <p className="mt-6 text-xl text-zinc-600 leading-relaxed max-w-2xl">
            Mandatory salary ranges. Company accountability scores. An AI career
            agent that applies, prepares, and negotiates on your behalf. Zero
            bullshit.
          </p>
          <div className="mt-10 flex gap-4">
            <Link
              href="/register?role=candidate"
              className="bg-emerald-600 text-white rounded-lg py-3 px-8 text-lg font-medium hover:bg-emerald-700"
            >
              Find a job
            </Link>
            <Link
              href="/register?role=company"
              className="border border-zinc-300 text-zinc-700 rounded-lg py-3 px-8 text-lg font-medium hover:border-zinc-400"
            >
              Hire talent
            </Link>
          </div>
        </div>

        {/* Value props */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <div>
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 text-lg font-bold mb-4">
              $
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">
              Mandatory salary ranges
            </h3>
            <p className="mt-2 text-zinc-600">
              Every job posts real salary numbers. No &quot;competitive
              salary&quot;, no guessing. If they won&apos;t share it, they
              can&apos;t post here.
            </p>
          </div>
          <div>
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 text-lg font-bold mb-4">
              7d
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">
              7-day response guarantee
            </h3>
            <p className="mt-2 text-zinc-600">
              Companies must respond within 7 days or their public score drops.
              No more applying into the void.
            </p>
          </div>
          <div>
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 text-lg font-bold mb-4">
              AI
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">
              Your AI career agent
            </h3>
            <p className="mt-2 text-zinc-600">
              An AI agent that monitors jobs, applies for you, preps you for
              interviews, and tells you what to ask for. A recruiter that works
              for you.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Candid. Radical transparency in
          hiring.
        </div>
      </footer>
    </div>
  );
}
