import { SismoClientDto } from './sismos-client.dto.js';

export interface SismosResponseDto {
  disponible: boolean;
  mensaje: string;
  total: number;
  datos: SismoClientDto[];
}