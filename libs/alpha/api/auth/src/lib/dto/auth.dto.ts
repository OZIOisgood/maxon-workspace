import { IsEmail, IsOptional, IsString, MinLength, ValidateIf } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

export class RegisterDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @IsOptional()
  avatar?: string;
}

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  name?: string;

  @ValidateIf((o) => o.avatar !== null)
  @IsString()
  @IsOptional()
  avatar?: string | null;
}

export class AuthResponseDto {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
  };
}
