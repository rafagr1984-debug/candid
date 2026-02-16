import { z } from "zod";

export const createReviewSchema = z.object({
  companyId: z.string(),
  title: z.string().min(5, "Title must be at least 5 characters"),
  rating: z.number().int().min(1).max(5),
  pros: z.string().min(50, "Pros must be at least 50 characters"),
  cons: z.string().min(50, "Cons must be at least 50 characters"),
  interviewProcess: z.string().optional(),
  salaryShared: z.number().int().positive().optional(),
  role: z.string().optional(),
  employmentStatus: z.enum(["CURRENT", "FORMER", "INTERVIEWED"]),
  isAnonymous: z.boolean().default(true),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
