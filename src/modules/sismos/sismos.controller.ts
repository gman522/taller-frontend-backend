import { Controller, Get } from '@nestjs/common';
import { SismosService } from './sismos.service.js';
import { SismosResponseDto } from './dto/sismos-response.dto.js';

@Controller('api/sismos')
export class SismosController {
  constructor(private readonly sismosService: SismosService) {}

  @Get()
  async obtenerSismos(): Promise<SismosResponseDto> {
    return this.sismosService.obtenerSismos();
  }
}