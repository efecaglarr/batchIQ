import { z } from "zod";

export const INDUSTRIES = ["chemical", "textile", "food", "other"] as const;
export const COMPANY_SIZES = ["1-20", "21-50", "51-200", "200+"] as const;

// Shared between the client form and the API route so both sides
// enforce the same rules.
export const waitlistSignupSchema = z.object({
  email: z
    .string({ required_error: "Email is required." })
    .trim()
    .toLowerCase()
    .min(1, "Email is required.")
    .max(254, "Email is too long.")
    .email("Enter a valid email address."),
  companyName: z.string().trim().max(200).optional(),
  industry: z.enum(INDUSTRIES).optional(),
  companySize: z.enum(COMPANY_SIZES).optional(),
  source: z.string().trim().max(500).optional(),
});

export type WaitlistSignupInput = z.infer<typeof waitlistSignupSchema>;

export const contactMessageSchema = z.object({
  email: z
    .string({ required_error: "Email is required." })
    .trim()
    .toLowerCase()
    .min(1, "Email is required.")
    .max(254, "Email is too long.")
    .email("Enter a valid email address."),
  message: z
    .string({ required_error: "Message is required." })
    .trim()
    .min(1, "Message is required.")
    .max(5000, "Message is too long (5000 characters max)."),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
