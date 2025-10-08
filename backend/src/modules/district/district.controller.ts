import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DistrictService } from './district.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('districts')
@Controller('districts')
export class DistrictController {
  constructor(private readonly districtService: DistrictService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'Get all districts' })
  @ApiResponse({ status: 200, description: 'Districts retrieved successfully' })
  findAll() {
    return this.districtService.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get district by ID' })
  @ApiResponse({ status: 200, description: 'District retrieved successfully' })
  @ApiResponse({ status: 404, description: 'District not found' })
  findOne(@Param('id') id: string) {
    return this.districtService.findOne(id);
  }
}
