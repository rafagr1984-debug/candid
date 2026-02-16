import { z } from "zod";

export const createJobSchema = z
  .object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(50, "Description must be at least 50 characters"),
    requirements: z.string().optional(),
    salaryMin: z.number().int().positive("Minimum salary must be positive"),
    salaryMax: z.number().int().positive("Maximum salary must be positive"),
    salaryCurrency: z.string().length(3, "Currency must be a 3-letter code"),
    salaryPeriod: z.enum(["YEARLY", "MONTHLY", "HOURLY"]),
    locationType: z.enum(["REMOTE", "HYBRID", "ONSITE"]),
    locationCity: z.string().optional(),
    locationCountry: z.string().optional(),
    employmentType: z.enum([
      "FULL_TIME",
      "PART_TIME",
      "CONTRACT",
      "FREELANCE",
      "INTERNSHIP",
    ]),
    experienceLevel: z.enum(["JUNIOR", "MID", "SENIOR", "LEAD", "EXECUTIVE"]),
    skills: z
      .array(
        z.object({
          skillId: z.string(),
          isRequired: z.boolean(),
        })
      )
      .optional(),
  })
  .refine((data) => data.salaryMax >= data.salaryMin, {
    message: "Maximum salary must be greater than or equal to minimum salary",
    path: ["salaryMax"],
  });

export type CreateJobInput = z.infer<typeof createJobSchema>;
