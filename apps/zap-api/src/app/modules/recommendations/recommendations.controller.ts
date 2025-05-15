import { Controller, Get } from '@nestjs/common';
import { ZapTrackDto } from '../tracks/models/zap-track.model';
import { RecommendationsService } from './recommendations.service';

@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendations: RecommendationsService) {}

  /**
   * Get recommended tracks endpoint
   * @returns {Promise<ZapTrackDto[]>} Array of recommended tracks
   */
  @Get()
  async getRecommendedTracks(): Promise<ZapTrackDto[]> {
    return this.recommendations.getRecommendedTracks();
  }
}
