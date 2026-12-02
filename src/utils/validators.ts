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
