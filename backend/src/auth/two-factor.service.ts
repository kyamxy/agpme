import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as crypto from 'crypto';

@Injectable()
export class TwoFactorService {
  constructor(private prisma: PrismaService) {}

  generateCode(): string {
    return crypto.randomInt(100000, 999999).toString();
  }

  async createCode(userId: string, method: 'email' | 'sms'): Promise<string> {
    const code = this.generateCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await this.prisma.twoFactorCode.create({
      data: {
        userId,
        code,
        method,
        expiresAt,
      },
    });

    return code;
  }

  async verifyCode(userId: string, code: string): Promise<boolean> {
    const twoFactorCode = await this.prisma.twoFactorCode.findFirst({
      where: {
        userId,
        code,
        used: false,
        expiresAt: { gte: new Date() },
      },
    });

    if (!twoFactorCode) {
      return false;
    }

    await this.prisma.twoFactorCode.update({
      where: { id: twoFactorCode.id },
      data: { used: true },
    });

    return true;
  }

  async cleanExpiredCodes(): Promise<void> {
    await this.prisma.twoFactorCode.deleteMany({
      where: {
        OR: [
          { expiresAt: { lt: new Date() } },
          { used: true, createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
        ],
      },
    });
  }
}
