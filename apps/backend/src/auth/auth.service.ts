import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Role, User } from './user.model'

// In production this would be a DB repository
const MOCK_USERS: (User & { passwordHash: string })[] = [
  { id: '1', name: 'Admin User', email: 'admin@uuip.de', role: Role.ADMIN, passwordHash: 'admin123' },
  { id: '2', name: 'City Official', email: 'official@berlin.de', role: Role.CITY_OFFICIAL, passwordHash: 'official123' },
  { id: '3', name: 'Citizen', email: 'citizen@berlin.de', role: Role.CITIZEN, passwordHash: 'citizen123' },
]

export interface JwtPayload {
  sub: string
  email: string
  role: Role
}

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = MOCK_USERS.find((u) => u.email === email && u.passwordHash === password)
    if (!user) throw new UnauthorizedException('Invalid credentials')
    const { passwordHash: _, ...result } = user
    return result
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password)
    const payload: JwtPayload = { sub: user.id, email: user.email, role: user.role }
    return { token: this.jwtService.sign(payload), user }
  }

  async validatePayload(payload: JwtPayload): Promise<User | null> {
    const user = MOCK_USERS.find((u) => u.id === payload.sub)
    if (!user) return null
    const { passwordHash: _, ...result } = user
    return result
  }
}
