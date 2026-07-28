import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { LoginDto } from '@benevi/shared-types';

export class LoginUserDto implements LoginDto {
  @IsEmail({}, { message: 'Debe proporcionar un email válido' })
  @IsNotEmpty({ message: 'El email es obligatorio' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  password: string;
}
