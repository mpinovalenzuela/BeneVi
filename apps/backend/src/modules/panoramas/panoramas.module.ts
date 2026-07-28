import { Module } from '@nestjs/common';
import { PanoramasController } from './panoramas.controller';
import { PanoramasService } from './panoramas.service';

@Module({
  controllers: [PanoramasController],
  providers: [PanoramasService],
  exports: [PanoramasService],
})
export class PanoramasModule {}
