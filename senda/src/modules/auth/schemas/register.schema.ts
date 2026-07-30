import { z } from 'zod'

export const registerSchema = z
  .object({
    fullname: z.string().min(1, 'Vui lòng nhập họ và tên'),
    email: z.string().min(1, 'Vui lòng nhập địa chỉ email').email('Địa chỉ email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu phải từ 6 ký tự trở lên'),
    confirmPassword: z.string().min(6, 'Vui lòng nhập lại mật khẩu xác nhận'),
    agree: z.boolean().refine((v) => v === true, {
      message: 'Bạn phải đồng ý với điều khoản dịch vụ và chính sách bảo mật',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không trùng khớp',
    path: ['confirmPassword'],
  })

export type RegisterSchema = z.infer<typeof registerSchema>

