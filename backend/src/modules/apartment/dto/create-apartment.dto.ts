import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsBoolean, IsOptional, Min, Max } from 'class-validator';

export class CreateApartmentDto {
  @ApiProperty({ description: 'Complex name', example: 'ЖК Солнечный' })
  @IsString()
  complexName: string;

  @ApiProperty({ description: 'Number of rooms', example: 2, minimum: 0, maximum: 10 })
  @IsNumber()
  @Min(0)
  @Max(10)
  rooms: number;

  @ApiProperty({ description: 'Area in square meters', example: 65.5, minimum: 10, maximum: 500 })
  @IsNumber()
  @Min(10)
  @Max(500)
  area: number;

  @ApiProperty({ description: 'Completion year', example: 2024, minimum: 2020, maximum: 2030 })
  @IsNumber()
  @Min(2020)
  @Max(2030)
  completionYear: number;

  @ApiProperty({ description: 'Price in rubles', example: 12500000, minimum: 1000000 })
  @IsNumber()
  @Min(1000000)
  price: number;

  @ApiProperty({ description: 'Is new apartment', example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isNew?: boolean;

  @ApiProperty({ description: 'Is active', example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ description: 'Developer ID', example: 'dev_1' })
  @IsString()
  developerId: string;

  @ApiProperty({ description: 'District ID', example: 'dist_1' })
  @IsString()
  districtId: string;
}
