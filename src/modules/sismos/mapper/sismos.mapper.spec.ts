import { describe, expect, it } from 'vitest';
import { SismosMapper } from './sismos.mapper.js';
import { SismoApiDto } from '../dto/sismos-api.dto.js';

describe('SismosMapper', () => {
  const sismoBase: SismoApiDto = {
    Fecha: '2026-12-01 12:00:00',
    Profundidad: '100',
    Magnitud: '3.0',
    RefGeografica: 'Sismo de prueba',
    FechaUpdate: '2026-12-01T15:00:00Z',
  };

  const ahora = Date.parse('2026-12-01T15:15:00Z');

  it.each([
    ['3.9', 'Leve'],
    ['4.0', 'Moderado'],
    ['5.5', 'Moderado'],
    ['5.6', 'Fuerte'],
  ])('clasifica magnitud %s como %s', (magnitud, severidad) => {
    const resultado = SismosMapper.toClient(
      { ...sismoBase, Magnitud: magnitud },
      ahora,
    );

    expect(resultado.severidad).toBe(severidad);
  });

  it('limita el nivel visual superior a 5', () => {
    const resultado = SismosMapper.toClient(
      { ...sismoBase, Magnitud: '7.2' },
      ahora,
    );

    expect(resultado.nivelVisual).toBe(5);
  });

  it('limita el nivel visual inferior a 1', () => {
    const resultado = SismosMapper.toClient(
      { ...sismoBase, Magnitud: '0.5' },
      ahora,
    );

    expect(resultado.nivelVisual).toBe(1);
  });

  it('convierte magnitud y profundidad a números', () => {
    const resultado = SismosMapper.toClient(sismoBase, ahora);

    expect(resultado.magnitud).toBe(3);
    expect(resultado.profundidad).toBe(100);
  });

  it('formatea correctamente la fecha y hora', () => {
    const resultado = SismosMapper.toClient(sismoBase, ahora);

    expect(resultado.fecha).toBe('01/12/2026');
    expect(resultado.hora).toBe('12:00:00');
  });

  it('calcula correctamente el tiempo transcurrido', () => {
    const resultado = SismosMapper.toClient(sismoBase, ahora);

    expect(resultado.tiempoTranscurrido).toBe('Hace 15 minutos');
  });
});