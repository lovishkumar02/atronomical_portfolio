import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tell me your name.")
    .max(80, "Keep your name under 80 characters.")
    .regex(/^[^\r\n]+$/, "Enter your name on one line."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Keep your email under 254 characters."),
  message: z
    .string()
    .trim()
    .min(20, "Add a little more detail (at least 20 characters).")
    .max(2000, "Keep your message under 2,000 characters."),
  company: z.string().trim().max(120).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string[]>>;

export type ContactResponse = {
  ok: boolean;
  message: string;
  errors?: ContactErrors;
};
