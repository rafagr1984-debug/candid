import { prisma } from "@/lib/db";
import { CreateJobInput } from "@/lib/validations/job";

const EXPIRATION_DAYS = 30;
const MAX_RENEWALS = 3;

export async function createJob(companyId: string, input: CreateJobInput) {
  const { skills, ...jobData } = input;

  const job = await prisma.job.create({
    data: {
      ...jobData,
      companyId,
      status: "DRAFT",
      ...(skills && {
        skills: {
          create: skills.map((s) => ({
            skillId: s.skillId,
            isRequired: s.isRequired,
          })),
        },
      }),
    },
    include: { skills: { include: { skill: true } } },
  });

  return job;
}

export async function publishJob(jobId: string, companyId: string) {
  const job = await prisma.job.findFirst({
    where: { id: jobId, companyId },
  });

  if (!job) throw new Error("Job not found");
  if (job.status !== "DRAFT" && job.status !== "PAUSED")
    throw new Error("Job cannot be published from current status");

  const now = new Date();
  const expiresAt = new Date(now.getTime() + EXPIRATION_DAYS * 24 * 60 * 60 * 1000);

  return prisma.job.update({
    where: { id: jobId },
    data: {
      status: "ACTIVE",
      publishedAt: now,
      expiresAt,
    },
  });
}

export async function renewJob(jobId: string, companyId: string) {
  const job = await prisma.job.findFirst({
    where: { id: jobId, companyId },
  });

  if (!job) throw new Error("Job not found");
  if (job.renewalCount >= MAX_RENEWALS)
    throw new Error("Maximum renewals reached");

  const now = new Date();
  const expiresAt = new Date(now.getTime() + EXPIRATION_DAYS * 24 * 60 * 60 * 1000);

  return prisma.job.update({
    where: { id: jobId },
    data: {
      expiresAt,
      renewalCount: { increment: 1 },
      status: "ACTIVE",
    },
  });
}

export async function searchJobs(filters: {
  query?: string;
  locationType?: string;
  experienceLevel?: string;
  employmentType?: string;
  salaryMin?: number;
  salaryCurrency?: string;
  skills?: string[];
  page?: number;
  limit?: number;
}) {
  const page = filters.page || 1;
  const limit = filters.limit || 20;
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {
    status: "ACTIVE",
    expiresAt: { gt: new Date() },
  };

  if (filters.query) {
    where.OR = [
      { title: { contains: filters.query, mode: "insensitive" } },
      { description: { contains: filters.query, mode: "insensitive" } },
    ];
  }

  if (filters.locationType) where.locationType = filters.locationType;
  if (filters.experienceLevel) where.experienceLevel = filters.experienceLevel;
  if (filters.employmentType) where.employmentType = filters.employmentType;
  if (filters.salaryMin) where.salaryMin = { gte: filters.salaryMin };

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      include: {
        company: { select: { name: true, slug: true, logo: true, healthScore: true } },
        skills: { include: { skill: true } },
      },
      orderBy: { publishedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.job.count({ where }),
  ]);

  return { jobs, total, page, totalPages: Math.ceil(total / limit) };
}
