import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { DeezerTrack } from './models/deezer-track.model';
import { ZapTrackDto } from './models/zap-track.model';
import { TracksService } from './tracks.service';

@Controller('tracks')
export class TracksController {
  constructor(private readonly tracks: TracksService) {}

  @Get(':id')
  async getTrackById(
    @Param('id', ParseUUIDPipe) id: string
  ): Promise<ZapTrackDto> {
    return this.tracks.getTrackById(id);
  }

  @Post('fetch')
  async fetchAndSave(
    @Query('amount', ParseIntPipe) requestedAmount: number
  ): Promise<{
    data: DeezerTrack[];
    returned: number;
    saved: number;
  }> {
    if (requestedAmount < 1) {
      throw new BadRequestException('`amount` must be a positive integer');
    }

    // 1) fetch from Deezer
    const data = await this.tracks.fetchTracks(requestedAmount);

    // 2) persist only the IDs, skipping duplicates
    const saved = await this.tracks.saveDeezerIds(data);

    return {
      data,
      returned: data.length,
      saved,
    };
  }
}
