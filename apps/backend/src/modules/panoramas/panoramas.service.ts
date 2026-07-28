import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CacheService } from '../../common/cache/cache.service';
import { QueryPanoramasDto } from './dto/query-panoramas.dto';
import { CursorPaginatedResponse, PanoramaResponse } from '@benevi/shared-types';

export interface CursorPayload {
  fechaInicio: string;
  id: string;
}

@Injectable()
export class PanoramasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cacheService: CacheService,
  ) {}

  /**
   * Codifica el payload del cursor a Base64
   */
  private encodeCursor(payload: CursorPayload): string {
    return Buffer.from(JSON.stringify(payload)).toString('base64');
  }

  /**
   * Decodifica el cursor desde Base64
   */
  private decodeCursor(cursorStr: string): CursorPayload | null {
    try {
      const decoded = Buffer.from(cursorStr, 'base64').toString('utf-8');
      return JSON.parse(decoded);
    } catch {
      return null;
    }
  }

  /**
   * Invalidar caché de panoramas de hoy
   */
  async invalidateTodayCache(): Promise<void> {
    await this.cacheService.invalidatePattern('panoramas:today:');
  }

  /**
   * Consulta principal de panoramas con filtros combinables y paginación cursor-based
   */
  async findAll(query: QueryPanoramasDto): Promise<CursorPaginatedResponse<PanoramaResponse>> {
    const limit = query.limit ?? 10;
    
    // Determinar si es la consulta por defecto del día de hoy sin filtros adicionales
    const isDefaultTodayQuery =
      !query.cursor &&
      !query.categoriaId &&
      !query.texto &&
      query.gratis === undefined;

    // Obtener fecha objetivo (default: fecha actual YYYY-MM-DD)
    const targetDateStr = query.fecha || new Date().toISOString().split('T')[0];

    // Verificar cache de hoy si aplica
    if (isDefaultTodayQuery) {
      const cacheKey = `panoramas:today:${targetDateStr}`;
      const cached = await this.cacheService.get<CursorPaginatedResponse<PanoramaResponse>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    // Construir filtro de fecha (desde las 00:00:00 hasta las 23:59:59 del día)
    const startOfDay = new Date(`${targetDateStr}T00:00:00.000Z`);
    const endOfDay = new Date(`${targetDateStr}T23:59:59.999Z`);

    const whereFilters: any = {
      estado: 'ACTIVO',
      fechaInicio: {
        gte: startOfDay,
        lte: endOfDay,
      },
    };

    // Filtro por categoría (soporta ID único o lista por comas)
    if (query.categoriaId) {
      const catIds = query.categoriaId.split(',').map((id) => id.trim()).filter(Boolean);
      if (catIds.length === 1) {
        whereFilters.categoriaId = catIds[0];
      } else if (catIds.length > 1) {
        whereFilters.categoriaId = { in: catIds };
      }
    }

    // Filtro por gratis
    if (query.gratis !== undefined) {
      whereFilters.esGratis = query.gratis;
    }

    // Filtro por texto de búsqueda libre (ILIKE usando contains insensitive)
    if (query.texto) {
      const searchText = query.texto.trim();
      whereFilters.OR = [
        { titulo: { contains: searchText, mode: 'insensitive' } },
        { descripcion: { contains: searchText, mode: 'insensitive' } },
      ];
    }

    // Paginación por cursor
    const andConditions: any[] = [whereFilters];

    if (query.cursor) {
      const cursorPayload = this.decodeCursor(query.cursor);
      if (cursorPayload) {
        const cursorDate = new Date(cursorPayload.fechaInicio);
        andConditions.push({
          OR: [
            { fechaInicio: { gt: cursorDate } },
            {
              fechaInicio: cursorDate,
              id: { gt: cursorPayload.id },
            },
          ],
        });
      }
    }

    const whereClause = andConditions.length > 1 ? { AND: andConditions } : whereFilters;

    // Consultar (take limit + 1 para saber si hay más registros)
    const items = await this.prisma.panorama.findMany({
      where: whereClause,
      include: {
        categoria: true,
      },
      orderBy: [
        { fechaInicio: 'asc' },
        { id: 'asc' },
      ],
      take: limit + 1,
    });

    let hasMore = false;
    let nextCursor: string | null = null;

    if (items.length > limit) {
      hasMore = true;
      const extraItem = items.pop(); // Remover el ítem extra
      const lastItem = items[items.length - 1];
      if (lastItem) {
        nextCursor = this.encodeCursor({
          fechaInicio: lastItem.fechaInicio.toISOString(),
          id: lastItem.id,
        });
      }
    }

    const formattedData: PanoramaResponse[] = items.map((item) => ({
      id: item.id,
      titulo: item.titulo,
      descripcion: item.descripcion,
      categoriaId: item.categoriaId,
      categoria: item.categoria ? {
        id: item.categoria.id,
        nombre: item.categoria.nombre,
        slug: item.categoria.slug,
        icono: item.categoria.icono || undefined,
        color: item.categoria.color || undefined,
        createdAt: item.categoria.createdAt.toISOString(),
      } : undefined,
      fechaInicio: item.fechaInicio.toISOString(),
      fechaFin: item.fechaFin ? item.fechaFin.toISOString() : null,
      horario: item.horario,
      region: item.region,
      ciudad: item.ciudad,
      comuna: item.comuna,
      barrio: item.barrio,
      direccion: item.direccion,
      latitud: item.latitud,
      longitud: item.longitud,
      costo: item.costo,
      esGratis: item.esGratis,
      imagenUrl: item.imagenUrl,
      organizador: item.organizador,
      estado: item.estado as any,
      createdAt: item.createdAt.toISOString(),
    }));

    const response: CursorPaginatedResponse<PanoramaResponse> = {
      data: formattedData,
      meta: {
        nextCursor,
        hasMore,
        count: formattedData.length,
      },
    };

    // Guardar en cache si es la consulta por defecto de hoy
    if (isDefaultTodayQuery) {
      const cacheKey = `panoramas:today:${targetDateStr}`;
      await this.cacheService.set(cacheKey, response, 300); // 5 min TTL
    }

    return response;
  }

  /**
   * Obtener detalle de un panorama por ID
   */
  async findOne(id: string): Promise<PanoramaResponse> {
    const item = await this.prisma.panorama.findUnique({
      where: { id },
      include: { categoria: true },
    });

    if (!item) {
      throw new NotFoundException(`Panorama con ID ${id} no encontrado`);
    }

    return {
      id: item.id,
      titulo: item.titulo,
      descripcion: item.descripcion,
      categoriaId: item.categoriaId,
      categoria: item.categoria ? {
        id: item.categoria.id,
        nombre: item.categoria.nombre,
        slug: item.categoria.slug,
        icono: item.categoria.icono || undefined,
        color: item.categoria.color || undefined,
        createdAt: item.categoria.createdAt.toISOString(),
      } : undefined,
      fechaInicio: item.fechaInicio.toISOString(),
      fechaFin: item.fechaFin ? item.fechaFin.toISOString() : null,
      horario: item.horario,
      region: item.region,
      ciudad: item.ciudad,
      comuna: item.comuna,
      barrio: item.barrio,
      direccion: item.direccion,
      latitud: item.latitud,
      longitud: item.longitud,
      costo: item.costo,
      esGratis: item.esGratis,
      imagenUrl: item.imagenUrl,
      organizador: item.organizador,
      estado: item.estado as any,
      createdAt: item.createdAt.toISOString(),
    };
  }

  /**
   * Obtener listado de categorías disponibles
   */
  async getCategorias() {
    return this.prisma.categoria.findMany({
      orderBy: { nombre: 'asc' },
    });
  }
}
