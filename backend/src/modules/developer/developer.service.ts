import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class DeveloperService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.developer.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.developer.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            apartments: true,
            sources: true,
          },
        },
      },
    });
  }
}
