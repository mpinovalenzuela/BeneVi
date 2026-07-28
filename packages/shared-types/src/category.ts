export interface CategoryResponse {
  id: string;
  nombre: string;
  slug: string;
  icono?: string | null;
  color?: string | null;
  createdAt: string;
}

export interface CreateCategoryDto {
  nombre: string;
  icono?: string;
  color?: string;
}
