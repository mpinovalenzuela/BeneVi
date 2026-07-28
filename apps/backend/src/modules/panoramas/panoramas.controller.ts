import { Controller, Get, Param, Query } from '@nestjs/common';
import { PanoramasService } from './panoramas.service';
import { QueryPanoramasDto } from './dto/query-panoramas.dto';

@Controller('panoramas')
export class PanoramasController {
  constructor(private readonly panoramasService: PanoramasService) {}

  @Get()
  async findAll(@Query() query: QueryPanoramasDto) {
    return this.panoramasService.findAll(query);
  }

  @Get('categorias')
  async getCategorias() {
    return this.panoramasService.getCategorias();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.panoramasService.findOne(id);
  }
}
