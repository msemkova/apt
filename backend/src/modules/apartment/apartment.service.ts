import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { RedisService } from '../../common/redis/redis.service';
import { CreateApartmentDto } from './dto/create-apartment.dto';
import { UpdateApartmentDto } from './dto/update-apartment.dto';
import { ApartmentQueryDto } from './dto/apartment-query.dto';

@Injectable()
export class ApartmentService {
  constructor(
    private prisma: PrismaService,
    private redis: RedisService,
  ) {}

  async create(createApartmentDto: CreateApartmentDto) {
    return this.prisma.apartment.create({
      data: createApartmentDto,
      include: {
        developer: true,
        district: true,
      },
    });
  }

  async findAll(query: ApartmentQueryDto) {
    const {
      page = 1,
      limit = 20,
      search,
      rooms,
      minArea,
      maxArea,
      minPrice,
      maxPrice,
      minYear,
      maxYear,
      developers,
      districts,
      isNew,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const skip = (page - 1) * limit;

    // Create cache key based on query parameters
    const cacheKey = `apartments:${JSON.stringify(query)}`;
    
    // Try to get from cache first
    const cached = await this.redis.getJson(cacheKey);
    if (cached) {
      return cached;
    }

    // Build where clause
    const where: any = {
      isActive: true,
    };

    // Search filter
    if (search) {
      where.OR = [
        { complexName: { contains: search, mode: 'insensitive' } },
        { developer: { name: { contains: search, mode: 'insensitive' } } },
        { district: { name: { contains: search, mode: 'insensitive' } } },
      ];
    }

    // Rooms filter
    if (rooms && rooms.length > 0) {
      where.rooms = { in: rooms };
    }

    // Area filter
    if (minArea || maxArea) {
      where.area = {};
      if (minArea) where.area.gte = minArea;
      if (maxArea) where.area.lte = maxArea;
    }

    // Price filter
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    // Year filter
    if (minYear || maxYear) {
      where.completionYear = {};
      if (minYear) where.completionYear.gte = minYear;
      if (maxYear) where.completionYear.lte = maxYear;
    }

    // Developer filter
    if (developers && developers.length > 0) {
      where.developerId = { in: developers };
    }

    // District filter
    if (districts && districts.length > 0) {
      where.districtId = { in: districts };
    }

    // New apartments filter
    if (isNew !== undefined) {
      where.isNew = isNew;
    }

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    // Get total count
    const total = await this.prisma.apartment.count({ where });

    // Get apartments
    const apartments = await this.prisma.apartment.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        developer: true,
        district: true,
        _count: {
          select: {
            favorites: true,
          },
        },
      },
    });

    const result = {
      data: apartments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };

    // Cache the result for 5 minutes
    await this.redis.setJson(cacheKey, result, 300);

    return result;
  }

  async findOne(id: string) {
    const apartment = await this.prisma.apartment.findUnique({
      where: { id },
      include: {
        developer: true,
        district: true,
        sources: {
          include: {
            source: true,
          },
        },
        _count: {
          select: {
            favorites: true,
          },
        },
      },
    });

    if (!apartment) {
      throw new NotFoundException('Apartment not found');
    }

    return apartment;
  }

  async update(id: string, updateApartmentDto: UpdateApartmentDto) {
    const apartment = await this.findOne(id);

    return this.prisma.apartment.update({
      where: { id },
      data: updateApartmentDto,
      include: {
        developer: true,
        district: true,
      },
    });
  }

  async remove(id: string) {
    const apartment = await this.findOne(id);

    return this.prisma.apartment.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async getStats() {
    const [
      totalApartments,
      newApartments,
      averagePrice,
      priceRange,
      roomDistribution,
      districtDistribution,
    ] = await Promise.all([
      // Total apartments
      this.prisma.apartment.count({
        where: { isActive: true },
      }),
      
      // New apartments (last 24 hours)
      this.prisma.apartment.count({
        where: {
          isActive: true,
          isNew: true,
        },
      }),
      
      // Average price
      this.prisma.apartment.aggregate({
        where: { isActive: true },
        _avg: { price: true },
      }),
      
      // Price range
      this.prisma.apartment.aggregate({
        where: { isActive: true },
        _min: { price: true },
        _max: { price: true },
      }),
      
      // Room distribution
      this.prisma.apartment.groupBy({
        by: ['rooms'],
        where: { isActive: true },
        _count: { rooms: true },
        orderBy: { rooms: 'asc' },
      }),
      
      // District distribution
      this.prisma.apartment.groupBy({
        by: ['districtId'],
        where: { isActive: true },
        _count: { districtId: true },
      }),
    ]);

    // Get district names
    const districtIds = districtDistribution.map(d => d.districtId);
    const districts = await this.prisma.district.findMany({
      where: { id: { in: districtIds } },
      select: { id: true, name: true },
    });

    const districtDistributionWithNames = districtDistribution.map(d => ({
      districtId: d.districtId,
      count: d._count.districtId,
      districtName: districts.find(dist => dist.id === d.districtId)?.name || 'Unknown',
    }));

    return {
      totalApartments,
      newApartments,
      averagePrice: Math.round(averagePrice._avg.price || 0),
      priceRange: {
        min: priceRange._min.price || 0,
        max: priceRange._max.price || 0,
      },
      roomDistribution: roomDistribution.map(r => ({
        rooms: r.rooms,
        count: r._count.rooms,
      })),
      districtDistribution: districtDistributionWithNames,
    };
  }
}
