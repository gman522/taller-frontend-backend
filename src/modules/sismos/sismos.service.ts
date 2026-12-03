import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { SismoApiDto } from './dto/sismos-api.dto.js';
import { SismosResponseDto } from './dto/sismos-response.dto.js';
import { SismosMapper } from './mapper/sismos.mapper.js';

@Injectable()
export class SismosService {
  private readonly logger = new Logger(SismosService.name);

  private readonly apiUrl =
    'https://api.gael.cloud/general/public/sismos';

  async obtenerSismos(): Promise<SismosResponseDto> {
    try {
      const response = await axios.get<SismoApiDto[]>(this.apiUrl, {
        timeout: 10000,
      });

      if (!Array.isArray(response.data)) {
        throw new Error('Formato de respuesta inválido');
      }

      const ahora = Date.now();

      const datos = response.data.map((sismo) =>
        SismosMapper.toClient(sismo, ahora),
      );

      return {
        disponible: true,
        mensaje: 'Sismos obtenidos correctamente',
        total: datos.length,
        datos,
      };
    } catch (error) {
      this.logger.error(
        'Error al consultar la API externa',
        error instanceof Error ? error.message : String(error),
      );

      return {
        disponible: false,
        mensaje: 'La API externa no está disponible temporalmente',
        total: 0,
        datos: [],
      };
    }
  }
}