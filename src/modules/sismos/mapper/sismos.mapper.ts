import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
import { SismoApiDto } from '../dto/sismos-api.dto.js';
import { SismoClientDto, Severidad } from '../dto/sismos-client.dto.js';

dayjs.extend(utc);
dayjs.extend(timezone);

export class SismosMapper {
  static toClient(
    sismo: SismoApiDto,
    ahora: number = Date.now(),
  ): SismoClientDto {
    const magnitud = Number(sismo.Magnitud);
    const fecha = dayjs.tz(sismo.Fecha, 'America/Santiago');

    return {
      id: `${sismo.Fecha}-${sismo.RefGeografica}`,
      fecha: fecha.format('DD/MM/YYYY'),
      hora: fecha.format('HH:mm:ss'),
      profundidad: Number(sismo.Profundidad),
      magnitud,
      referenciaGeografica: sismo.RefGeografica.trim(),
      severidad: this.obtenerSeveridad(magnitud),
      nivelVisual: Math.min(5, Math.max(1, magnitud)),
      tiempoTranscurrido: this.obtenerTiempoTranscurrido(
        fecha.valueOf(),
        ahora,
      ),
    };
  }

  private static obtenerSeveridad(magnitud: number): Severidad {
    if (magnitud < 4) return 'Leve';
    if (magnitud <= 5.5) return 'Moderado';

    return 'Fuerte';
  }

  private static obtenerTiempoTranscurrido(
    fecha: number,
    ahora: number,
  ): string {
    const minutos = Math.max(0, Math.floor((ahora - fecha) / 60000));

    if (minutos === 0) return 'Hace menos de un minuto';
    if (minutos === 1) return 'Hace 1 minuto';
    if (minutos < 60) return `Hace ${minutos} minutos`;

    const horas = Math.floor(minutos / 60);

    if (horas === 1) return 'Hace 1 hora';
    if (horas < 24) return `Hace ${horas} horas`;

    const dias = Math.floor(horas / 24);

    return dias === 1 ? 'Hace 1 día' : `Hace ${dias} días`;
  }
}