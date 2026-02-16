import { prisma } from "@/lib/db";

const RESPONSE_DEADLINE_DAYS = 7;

export async function applyToJob(
  jobId: string,
  candidateId: string,
  coverNote?: string
) {
  const job = await prisma.job.findFirst({
    where: { id: jobId, status: "ACTIVE" },
  });

  if (!job) throw new Error("Job not found or not active");

  if (job.expiresAt && job.expiresAt < new Date()) {
    throw new Error("Job has expired");
  }

  const existing = await prisma.application.findUnique({
    where: { jobId_candidateId: { jobId, candidateId } },
  });

  if (existing) throw new Error("Already applied to this job");

  const application = await prisma.application.create({
    data: {
      jobId,
      candidateId,
      coverNote: coverNote?.slice(0, 500),
      status: "APPLIED",
    },
  });

  await prisma.job.update({
    where: { id: jobId },
    data: { applicationCount: { increment: 1 } },
  });

  return application;
}

export async function updateApplicationStatus(
  applicationId: string,
  companyId: string,
  status: "REVIEWING" | "INTERVIEW" | "OFFERED" | "REJECTED" | "HIRED"
) {
  const application = await prisma.application.findFirst({
    where: { id: applicationId, job: { companyId } },
  });

  if (!application) throw new Error("Application not found");

  const isFirstResponse =
    application.status === "APPLIED" && !application.respondedAt;

  return prisma.application.update({
    where: { id: applicationId },
    data: {
      status,
      ...(isFirstResponse && { respondedAt: new Date() }),
    },
  });
}

export async function checkOverdueApplications() {
  const deadline = new Date();
  deadline.setDate(deadline.getDate() - RESPONSE_DEADLINE_DAYS);

  const overdue = await prisma.application.findMany({
    where: {
      status: "APPLIED",
      respondedAt: null,
      appliedAt: { lt: deadline },
    },
    include: {
      job: { select: { companyId: true } },
    },
  });

  for (const app of overdue) {
    await prisma.notification.create({
      data: {
        userId: app.candidateId,
        type: "RESPONSE_OVERDUE",
        title: "No response from company",
        body: `Your application hasn't received a response in ${RESPONSE_DEADLINE_DAYS} days.`,
        link: `/applications`,
      },
    });
  }

  return overdue.length;
}
