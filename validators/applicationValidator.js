import { z } from "zod";

export const applicationSchema = z.object({
  role: z.string().min(2),
  status: z.string().min(1),
  applied_date: z.string().min(1),
  notes: z.string(),
  company_id: z.number().int().positive()
});

export const registerSchema = z.object({
  email: z.string().email("Email is not valid"),
  password: z.string().min(8, "Password must be at least 8 characters")
});