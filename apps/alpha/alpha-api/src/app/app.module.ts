import { PostsModule } from '@alpha/api/posts';
import { AuthModule } from '@alpha/api/auth';
import { AlphaPrismaService } from '@alpha/api/database';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [PostsModule, AuthModule],
  controllers: [],
  providers: [AlphaPrismaService],
  exports: [AlphaPrismaService],
})
export class AppModule {}
