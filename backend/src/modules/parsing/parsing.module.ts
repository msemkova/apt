import { Module } from '@nestjs/common';
import { ParsingService } from './parsing.service';
import { ParsingController } from './parsing.controller';
import { ApartmentUniquenessDetector } from './uniqueness-detector';

@Module({
  controllers: [ParsingController],
  providers: [ParsingService, ApartmentUniquenessDetector],
  exports: [ParsingService],
})
export class ParsingModule {}
