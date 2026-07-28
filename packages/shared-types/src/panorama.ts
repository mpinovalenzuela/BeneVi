import { CategoryResponse } from './category';

export enum EstadoPanorama {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  CANCELADO = 'CANCELADO',
}

export interface PanoramaResponse {
  id: string;
  titulo: string;
  descripcion: string;
  categoriaId: string;
  categoria?: CategoryResponse;
  fechaInicio: string;
  fechaFin?: string | null;
  horario: string;
  
  // Regionalización Chile
  region: string;
  ciudad: string;
  comuna: string;
  barrio?: string | null;
  direccion: string;
  latitud?: number | null;
  longitud?: number | null;

  costo: number;
  esGratis: boolean;
  imagenUrl?: string | null;
  organizador?: string | null;
  estado: EstadoPanorama;
  esFavorito?: boolean;
  createdAt: string;
}

export interface CreatePanoramaDto {
  titulo: string;
  descripcion: string;
  categoriaId: string;
  fechaInicio: string;
  fechaFin?: string;
  horario: string;
  region: string;
  ciudad: string;
  comuna: string;
  barrio?: string;
  direccion: string;
  latitud?: number;
  longitud?: number;
  costo?: number;
  esGratis?: boolean;
  imagenUrl?: string;
  organizador?: string;
}

export interface FilterPanoramasQuery {
  fecha?: string;
  categoriaId?: string;
  region?: string;
  comuna?: string;
  esGratis?: boolean;
  busqueda?: string;
}
