import z from 'zod'

export const registerSchema = z
  .object({
    fullname: z.string().min(1, 'Username is required'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Confirm Password must be at least 6 characters'),
    agree: z.boolean().refine((v) => v, {
      message: 'Bạn phải đồng ý điều khoản',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
  })

export type RegisterSchema = z.infer<typeof registerSchema>
