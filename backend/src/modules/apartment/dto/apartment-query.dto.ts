import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber, IsBoolean, IsArray, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class ApartmentQueryDto {
  @ApiProperty({ description: 'Page number', example: 1, required: false, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiProperty({ description: 'Items per page', example: 20, required: false, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @ApiProperty({ description: 'Search query', example: 'Солнечный', required: false })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({ description: 'Filter by rooms', example: [1, 2, 3], required: false })
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true })
  rooms?: number[];

  @ApiProperty({ description: 'Minimum area', example: 30, required: false, minimum: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(10)
  minArea?: number;

  @ApiProperty({ description: 'Maximum area', example: 100, required: false, maximum: 500 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Max(500)
  maxArea?: number;

  @ApiProperty({ description: 'Minimum price', example: 5000000, required: false, minimum: 1000000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1000000)
  minPrice?: number;

  @ApiProperty({ description: 'Maximum price', example: 20000000, required: false, minimum: 1000000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1000000)
  maxPrice?: number;

  @ApiProperty({ description: 'Minimum completion year', example: 2024, required: false, minimum: 2020 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(2020)
  minYear?: number;

  @ApiProperty({ description: 'Maximum completion year', example: 2026, required: false, maximum: 2030 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Max(2030)
  maxYear?: number;

  @ApiProperty({ description: 'Filter by developers', example: ['dev_1', 'dev_2'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  developers?: string[];

  @ApiProperty({ description: 'Filter by districts', example: ['dist_1', 'dist_2'], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  districts?: string[];

  @ApiProperty({ description: 'Filter by new apartments', example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isNew?: boolean;

  @ApiProperty({ description: 'Sort by field', example: 'price', required: false })
  @IsOptional()
  @IsString()
  sortBy?: string = 'createdAt';

  @ApiProperty({ description: 'Sort order', example: 'desc', required: false })
  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc' = 'desc';
}
