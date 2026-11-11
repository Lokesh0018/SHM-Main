import { z } from 'zod';

/**
 * Validation Schema for Contact Form.
 */
export const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(15, { message: 'Message must be at least 15 characters.' }),
  spamCheck: z.boolean().refine((val) => val === true, {
    message: 'Verification is required to submit this form.',
  }),
});

export type ContactFormData = z.infer<typeof contactSchema>;

/**
 * Validation Schema for Career Application.
 */
export const careerSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid 10-digit phone number.' }),
  role: z.string().min(1, { message: 'Please select a role.' }),
  portfolio: z.string().url({ message: 'Please enter a valid URL (include http/https).' }).or(z.literal('')),
  coverLetter: z.string().min(20, { message: 'Cover letter must be at least 20 characters.' }),
  resume: z.any()
    .refine((files) => files && files.length > 0, { message: 'Resume PDF is required.' })
    .refine(
      (files) => files && files[0]?.type === 'application/pdf',
      { message: 'Only PDF format is allowed.' }
    )
    .refine(
      (files) => files && files[0]?.size <= 5 * 1024 * 1024,
      { message: 'File size must not exceed 5MB.' }
    ),
  spamCheck: z.boolean().refine((val) => val === true, {
    message: 'Verification is required to submit application.',
  }),
});

export type CareerFormData = z.infer<typeof careerSchema>;
