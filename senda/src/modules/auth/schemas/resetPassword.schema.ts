import z from 'zod'

export const resetPassword = z
  .object({
    otp: z.string().length(6, 'otp = 6'),
    password: z.string().min(6, 'password >=6'),
    confirmPassword: z.string().min(6, 'Confirm Password must be at least 6 characters'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
  })
export type ResetPasswordSchema = z.infer<typeof resetPassword>
