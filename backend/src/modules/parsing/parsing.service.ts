import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { ApartmentUniquenessDetector } from './uniqueness-detector';

@Injectable()
export class ParsingService {
  private readonly logger = new Logger(ParsingService.name);

  constructor(
    private prisma: PrismaService,
    private uniquenessDetector: ApartmentUniquenessDetector,
  ) {}

  async parseAllSources() {
    this.logger.log('Starting parsing of all sources');
    
    const sources = await this.prisma.parsingSource.findMany({
      where: { isActive: true },
      include: { developer: true },
    });

    const results = {
      totalSources: sources.length,
      successful: 0,
      failed: 0,
      newApartments: 0,
      updatedApartments: 0,
      errors: [] as string[],
    };

    for (const source of sources) {
      try {
        this.logger.log(`Parsing source: ${source.name}`);
        const result = await this.parseSource(source);
        
        results.successful++;
        results.newApartments += result.newApartments;
        results.updatedApartments += result.updatedApartments;

        // Update source stats
        await this.prisma.parsingSource.update({
          where: { id: source.id },
          data: {
            lastParsed: new Date(),
            parseCount: { increment: 1 },
          },
        });

        this.logger.log(`Successfully parsed ${source.name}: ${result.newApartments} new, ${result.updatedApartments} updated`);
      } catch (error) {
        this.logger.error(`Failed to parse source ${source.name}:`, error);
        
        results.failed++;
        results.errors.push(`${source.name}: ${error.message}`);

        // Update error count
        await this.prisma.parsingSource.update({
          where: { id: source.id },
          data: {
            errorCount: { increment: 1 },
          },
        });

        // Log error
        await this.prisma.parsingLog.create({
          data: {
            sourceId: source.id,
            status: 'error',
            message: `Parsing failed: ${error.message}`,
            details: { error: error.stack },
          },
        });
      }
    }

    this.logger.log(`Parsing completed: ${results.successful} successful, ${results.failed} failed`);
    return results;
  }

  async parseSource(source: any) {
    // This is a placeholder implementation
    // In a real implementation, you would use Playwright or similar tools
    // to scrape the website and extract apartment data
    
    this.logger.log(`Parsing source: ${source.name} (${source.url})`);
    
    // Simulate parsing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock apartment data for demonstration
    const mockApartments = this.generateMockApartments(source);
    
    let newApartments = 0;
    let updatedApartments = 0;

    for (const apartmentData of mockApartments) {
      try {
        // Check for existing apartments
        const existingApartments = await this.prisma.apartment.findMany({
          where: {
            developerId: source.developerId,
            complexName: apartmentData.complexName,
            rooms: apartmentData.rooms,
            area: apartmentData.area,
          },
        });

        // Use uniqueness detector to find potential duplicates
        const duplicates = await this.uniquenessDetector.findDuplicates(
          apartmentData,
          existingApartments
        );

        if (duplicates.length > 0 && duplicates[0].isMatch) {
          // Update existing apartment
          const existing = duplicates[0].apartment;
          await this.prisma.apartment.update({
            where: { id: existing.id },
            data: {
              price: apartmentData.price,
              isNew: false,
              updatedAt: new Date(),
            },
          });
          updatedApartments++;
        } else {
          // Create new apartment
          const apartment = await this.prisma.apartment.create({
            data: {
              ...apartmentData,
              developerId: source.developerId,
              isNew: true,
            },
          });

          // Create apartment source relationship
          await this.prisma.apartmentSource.create({
            data: {
              apartmentId: apartment.id,
              sourceId: source.id,
              externalId: `ext_${Date.now()}_${Math.random()}`,
            },
          });

          newApartments++;
        }
      } catch (error) {
        this.logger.error(`Failed to process apartment:`, error);
      }
    }

    // Log successful parsing
    await this.prisma.parsingLog.create({
      data: {
        sourceId: source.id,
        status: 'success',
        message: `Parsed ${mockApartments.length} apartments: ${newApartments} new, ${updatedApartments} updated`,
        details: {
          newApartments,
          updatedApartments,
          totalProcessed: mockApartments.length,
        },
      },
    });

    return { newApartments, updatedApartments };
  }

  private generateMockApartments(source: any) {
    const complexes = [
      'ЖК Солнечный',
      'ЖК Парковый',
      'ЖК Лесной',
      'ЖК Центральный',
      'ЖК Речной',
      'ЖК Городской',
      'ЖК Садовый',
      'ЖК Морской',
    ];

    const apartments = [];
    const count = Math.floor(Math.random() * 5) + 1; // 1-5 apartments per source

    for (let i = 0; i < count; i++) {
      apartments.push({
        complexName: complexes[Math.floor(Math.random() * complexes.length)],
        rooms: Math.floor(Math.random() * 4) + 1, // 1-4 rooms
        area: Math.floor(Math.random() * 50) + 40, // 40-90 sqm
        completionYear: 2024 + Math.floor(Math.random() * 3), // 2024-2026
        price: Math.floor(Math.random() * 10000000) + 5000000, // 5-15M rubles
        districtId: 'dist_1', // Default district
      });
    }

    return apartments;
  }

  async getParsingStats() {
    const [totalSources, activeSources, lastParsing, recentLogs] = await Promise.all([
      this.prisma.parsingSource.count(),
      this.prisma.parsingSource.count({ where: { isActive: true } }),
      this.prisma.parsingSource.findFirst({
        where: { isActive: true },
        orderBy: { lastParsed: 'desc' },
        select: { lastParsed: true, name: true },
      }),
      this.prisma.parsingLog.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: { source: { select: { name: true } } },
      }),
    ]);

    return {
      totalSources,
      activeSources,
      lastParsing,
      recentLogs,
    };
  }
}
