export enum Rol {
  USUARIO = 'USUARIO',
  ADMINISTRADOR = 'ADMINISTRADOR',
}

export interface UserResponse {
  id: string;
  nombre: string;
  email: string;
  rol: Rol;
  createdAt: string;
}
