import { Controller, Get } from '@nestjs/common';
import { Post } from '@prisma/client';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getData(): Promise<Post[]> {
    return await this.appService.getPosts();
  }
}
