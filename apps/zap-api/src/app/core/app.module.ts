import { Module } from '@nestjs/common';
import { RecommendationsModule } from '../modules/recommendations/recommendations.module';
import { TracksModule } from '../modules/tracks/tracks.module';
import { PrismaService } from '../shared/services/prisma.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [TracksModule, RecommendationsModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
