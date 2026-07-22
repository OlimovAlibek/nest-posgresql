import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private authService: AuthService,
  ) { }

  async getUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        products: { select: { id: true, title: true, price: true } },
      },
    });
  }

  async register(body: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });

    if (existingUser) {
      throw new BadRequestException(
        "Bu email orqali oldin ro'yxatdan o'tilgan!",
      );
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    return this.prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
        role: 'ADMIN',
      },
    });
  }

  async login(body: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });

    if (!user) {
      throw new BadRequestException('Foydanavchi topilmadi!');
    }

    const isPasswordCorrect = await bcrypt.compare(
      body.password,
      user.password,
    );

    if (!isPasswordCorrect) {
      throw new BadRequestException("Parol notog'ri!");
    }

    const token = this.authService.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const { password, ...parolsizUser } = user;

    return {
      message: 'Login qilindi!',
      access_token: token,
      user: parolsizUser,
    };
  }
}
