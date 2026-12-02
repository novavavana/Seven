import { z } from "zod";
import {
  PARTNERSHIP_CATEGORY_OPTIONS,
  WAITLIST_INTEREST_OPTIONS,
} from "@/content/landing";

export const waitlistSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long.")
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (val) => val === "" || /^[+\d\s().-]{7,30}$/.test(val),
      "Please enter a valid phone number or leave this field blank."
    )
    .optional()
    .default(""),
  interestArea: z
    .string()
    .trim()
    .refine(
      (val) =>
        val === "" ||
        (WAITLIST_INTEREST_OPTIONS as readonly string[]).includes(val),
      "Please select a valid area of interest."
    )
    .optional()
    .default(""),
  consent: z.boolean().refine((val) => val === true, {
    message:
      "Please confirm you agree to the Privacy Policy before joining the waitlist.",
  }),
  // Honeypot field for basic automated spam prevention (must remain empty)
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
export type WaitlistValidated = z.infer<typeof waitlistSchema>;

export const partnershipSchema = z.object({
  organisationName: z
    .string()
    .trim()
    .min(2, "Please enter your organisation name.")
    .max(160, "Organisation name must be 160 characters or fewer."),
  contactName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Contact name must be 120 characters or fewer."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(254, "Email address is too long.")
    .transform((v) => v.toLowerCase()),
  category: z
    .string()
    .trim()
    .refine(
      (val) => (PARTNERSHIP_CATEGORY_OPTIONS as readonly string[]).includes(val),
      "Please select a partnership category."
    ),
  message: z
    .string()
    .trim()
    .min(15, "Please share a brief overview (at least 15 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you agree to the Privacy Policy to submit.",
  }),
  // Honeypot field for spam prevention
  companyFax: z.string().max(0, "Spam check failed.").optional().default(""),
});

export type PartnershipInput = z.input<typeof partnershipSchema>;
export type PartnershipValidated = z.infer<typeof partnershipSchema>;
