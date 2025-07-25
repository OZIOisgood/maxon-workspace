import { PostsModule } from '@alpha/api/posts';
import { AuthModule } from '@alpha/api/auth';
import { PrismaService } from '@alpha/shared/database';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [PostsModule, AuthModule],
  controllers: [],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
