import { PostsModule } from '@alpha/api/posts';
import { PrismaService } from '@alpha/shared/database';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [PostsModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
