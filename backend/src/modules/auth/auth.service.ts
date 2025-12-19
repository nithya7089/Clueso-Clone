import * as jwt from 'jsonwebtoken';
import { PrismaService } from '../../common/prisma.service';

// ===============================
// Environment Variables
// ===============================
const JWT_SECRET = process.env.JWT_SECRET as string;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL as string;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD as string;
const ADMIN_CODE = process.env.ADMIN_CODE as string;

// Debug (can remove later)
console.log(
  'ENV CHECK:',
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  ADMIN_CODE
);

export class AuthService {
  private prisma = new PrismaService();

  // ===============================
  // SIGNUP (Normal User Only)
  // ===============================
  async signup(email: string, password: string) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new Error('User already exists');
    }

    return this.prisma.user.create({
      data: {
        email,
        password,
        role: 'user',
      },
    });
  }

  // ===============================
  // LOGIN (Admin + User)
  // ===============================
  async login(
    email: string,
    password: string,
    role?: string,
    adminCode?: string
  ) {
    // -------- ADMIN LOGIN --------
    if (email === ADMIN_EMAIL) {
      if (
        password !== ADMIN_PASSWORD ||
        adminCode !== ADMIN_CODE
      ) {
        throw new Error('Invalid admin credentials');
      }

      const token = jwt.sign(
        {
          userId: 0,
          role: 'admin',
          email,
        },
        JWT_SECRET,
        { expiresIn: '1h' }
      );

      return {
        token,
        role: 'admin',
      };
    }

    // -------- NORMAL USER LOGIN --------
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        password,
      },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
        email: user.email,
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return {
      token,
      role: user.role,
    };
  }
}
