import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class DistrictService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.district.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.district.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            apartments: true,
          },
        },
      },
    });
  }
}
