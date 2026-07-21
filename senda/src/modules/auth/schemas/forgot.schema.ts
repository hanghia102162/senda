import { z } from 'zod'
export const ForgotSchema = z.object({
  email: z.string().min(1, 'Username is required'),
})
export type ForgotSchema = z.infer<typeof ForgotSchema>
