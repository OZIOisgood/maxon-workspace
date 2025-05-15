import { Module } from '@nestjs/common';
import { PrismaService } from '../../shared/services/prisma.service';
import { TracksModule } from '../tracks/tracks.module';
import { RecommendationsController } from './recommendations.controller';
import { RecommendationsService } from './recommendations.service';

@Module({
  imports: [TracksModule],
  controllers: [RecommendationsController],
  providers: [RecommendationsService, PrismaService],
  exports: [RecommendationsService],
})
export class RecommendationsModule {}
