import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  name: z.string().min(2).max(50),
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});