import {
  Body,
  Controller,
  Post,
  Get,
  Put,
  HttpCode,
  HttpStatus,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, AuthResponseDto, UpdateProfileDto } from './dto/auth.dto';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(loginDto);
  }

  @Public()
  @HttpCode(HttpStatus.CREATED)
  @Post('register')
  async register(@Body() registerDto: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(registerDto);
  }

  @Get('profile')
  async getProfile(@Request() req) {
    const userId = req.user.sub;
    return this.authService.validateUser(userId);
  }

  @Put('profile')
  async updateProfile(@Body() updateData: UpdateProfileDto, @Request() req) {
    const userId = req.user.sub;
    return this.authService.updateUser(userId, updateData);
  }
}
