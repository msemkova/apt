import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DeveloperService } from './developer.service';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('developers')
@Controller('developers')
export class DeveloperController {
  constructor(private readonly developerService: DeveloperService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'Get all developers' })
  @ApiResponse({ status: 200, description: 'Developers retrieved successfully' })
  findAll() {
    return this.developerService.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get developer by ID' })
  @ApiResponse({ status: 200, description: 'Developer retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Developer not found' })
  findOne(@Param('id') id: string) {
    return this.developerService.findOne(id);
  }
}
