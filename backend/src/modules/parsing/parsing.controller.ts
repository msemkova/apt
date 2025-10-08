import { Controller, Post, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ParsingService } from './parsing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('parsing')
@Controller('parsing')
export class ParsingController {
  constructor(private readonly parsingService: ParsingService) {}

  @Post('start')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Start parsing all sources' })
  @ApiResponse({ status: 200, description: 'Parsing started successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async startParsing() {
    return this.parsingService.parseAllSources();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get parsing statistics' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  async getStats() {
    return this.parsingService.getParsingStats();
  }
}
