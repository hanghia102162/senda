import type { UserInterface, AuthPayload } from '../types/auth'
import { httpService } from '@/services/http.service'
import type { LoginSchema } from '../schemas/login.schema'
import type { RegisterSchema } from '../schemas/register.schema'
export const AUTH_URL = {
  LOGIN: '/auth/login',
  ME: '/auth/me',
  REFRESH: '/auth/refresh',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
}
export class AuthService {
  static async Login(data: LoginSchema) {
    const metadata = await httpService.post<AuthPayload>(AUTH_URL.LOGIN, data)
    console.log('API auth.api:', metadata)
    return metadata
  }
  static async Me() {
    const metadata = await httpService.get<UserInterface>(AUTH_URL.ME)
    return metadata
  }
  static async refreshToken() {
    const metadata = await httpService.post<AuthPayload>(AUTH_URL.REFRESH)
    return metadata
  }
  static async register(data: RegisterSchema) {
    const metadata = await httpService.post<
      Omit<UserInterface, 'user_name_created' | 'user_name_updated'>
    >(AUTH_URL.REGISTER, data)
    return metadata
  }

  static async logout() {
    await httpService.post(AUTH_URL.LOGOUT)
  }
}
