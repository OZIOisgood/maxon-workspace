import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/services/prisma.service';
import { ZapTrackDto } from '../tracks/models/zap-track.model';
import { TracksService } from '../tracks/tracks.service';

@Injectable()
export class RecommendationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tracksService: TracksService
  ) {}

  /**
   * Get 10 random tracks from the database as recommendations
   * @returns Promise<ZapTrackDto[]> Array of track DTOs
   */
  async getRecommendedTracks(): Promise<ZapTrackDto[]> {
    // Get the total count of tracks in the database
    const totalCount = await this.prisma.track.count();

    if (totalCount === 0) {
      return [];
    }

    // Get 10 random tracks or all if less than 10
    const limit = Math.min(10, totalCount);

    // Use Prisma's raw query capability to select random records efficiently
    // This is better than ordering by ID which isn't truly random
    const randomTracks = await this.prisma.$queryRaw<Array<{ id: string }>>`
      SELECT id FROM "Track"
      ORDER BY RANDOM()
      LIMIT ${limit}
    `;

    // If no tracks were found in the database
    if (!randomTracks.length) {
      return [];
    }

    // For each track ID, get the full track data using the existing tracks service
    const trackPromises = randomTracks.map((track) =>
      this.tracksService.getTrackById(track.id)
    );

    return Promise.all(trackPromises);
  }
}
