import { api } from './api';
import { CategoryResponse, CursorPaginatedResponse, FilterPanoramasQuery, PanoramaResponse } from '@benevi/shared-types';

export const panoramasService = {
  async getPanoramas(filters: FilterPanoramasQuery): Promise<CursorPaginatedResponse<PanoramaResponse>> {
    const params = new URLSearchParams();

    if (filters.fecha) params.append('fecha', filters.fecha);
    if (filters.categoriaId) params.append('categoriaId', filters.categoriaId);
    if (filters.texto) params.append('texto', filters.texto);
    if (filters.gratis !== undefined && filters.gratis !== '') {
      params.append('gratis', String(filters.gratis));
    }
    if (filters.cursor) params.append('cursor', filters.cursor);
    if (filters.limit) params.append('limit', String(filters.limit));

    const response = await api.get<CursorPaginatedResponse<PanoramaResponse>>(`/panoramas?${params.toString()}`);
    return response.data;
  },

  async getCategorias(): Promise<CategoryResponse[]> {
    const response = await api.get<CategoryResponse[]>('/panoramas/categorias');
    return response.data;
  },

  async getPanoramaById(id: string): Promise<PanoramaResponse> {
    const response = await api.get<PanoramaResponse>(`/panoramas/${id}`);
    return response.data;
  },
};
