import { z } from "zod";

export const SERVICE_INTERESTS = [
  "general",
  "website-design",
  "website-development",
  "translation",
  "other",
] as const;

export type ServiceInterest = (typeof SERVICE_INTERESTS)[number];

export const SERVICE_LABELS: Record<ServiceInterest, string> = {
  general: "General enquiry",
  "website-design": "Website Design",
  "website-development": "Website Development",
  translation: "Translation Services",
  other: "Something else",
};

/** Shared client/server schema for the public enquiry form. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .max(32)
    .regex(/^[+()\-.\s\d]*$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  service: z.enum(SERVICE_INTERESTS),
  budget: z
    .enum(["under-1000", "1000-5000", "5000-10000", "10000+", "not-sure"])
    .optional()
    .or(z.literal("")),
  preferredContact: z.enum(["email", "phone"]).default("email"),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(4000),
  consent: z.boolean().refine((value) => value === true, {
    message: "Please confirm you are happy for us to contact you about your enquiry.",
  }),
  /** Honeypot — must stay empty. */
  companyWebsite: z.string().max(0).optional(),
  /** Epoch ms when the form was rendered — used for timing-based spam checks. */
  startedAt: z.number().int().positive().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
