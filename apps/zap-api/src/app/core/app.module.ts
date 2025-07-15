import { PostsModule } from '@alpha/api/posts';
import { Module } from '@nestjs/common';
import { PrismaService } from '../shared/services/prisma.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [PostsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
