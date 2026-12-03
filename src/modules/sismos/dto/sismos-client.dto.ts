export type Severidad = 'Leve' | 'Moderado' | 'Fuerte';

export interface SismoClientDto {
  id: string;
  fecha: string;
  hora: string;
  profundidad: number;
  magnitud: number;
  referenciaGeografica: string;
  severidad: Severidad;
  nivelVisual: number;
  tiempoTranscurrido: string;
}