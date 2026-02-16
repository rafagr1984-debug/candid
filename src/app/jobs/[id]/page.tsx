import Link from "next/link";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // TODO: Fetch job from database
  // const job = await prisma.job.findUnique({ where: { id }, include: { company: true, skills: { include: { skill: true } } } });

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            candid
          </Link>
          <Link href="/jobs" className="text-sm text-zinc-600 hover:text-zinc-900">
            ← Back to jobs
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl border border-zinc-200 p-8">
          <p className="text-sm text-zinc-500">Job ID: {id}</p>
          <p className="mt-4 text-zinc-500">
            Job detail page — will be populated when jobs exist in the database.
          </p>
        </div>
      </main>
    </div>
  );
}
