import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid phone number")
    .max(40, "Please enter a valid phone number"),
  city: z.string().trim().min(2, "City is required").max(100),
});
