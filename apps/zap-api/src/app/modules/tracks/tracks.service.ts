import { HttpService } from '@nestjs/axios';
import {
  BadGatewayException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../../shared/services/prisma.service';
import { DeezerTrack } from './models/deezer-track.model';
import { ZapTrack, ZapTrackDto } from './models/zap-track.model';

@Injectable()
export class TracksService {
  private readonly DEEZER_BASE = 'https://api.deezer.com';
  private readonly REQUEST_PAUSE_MS = 250;

  constructor(
    private readonly http: HttpService,
    private readonly prisma: PrismaService
  ) {}

  async fetchTracks(requested: number): Promise<DeezerTrack[]> {
    if (requested <= 0) return [];

    const SEEDS = 'abcdefghijklmnopqrstuvwxyz0123456789'.split('');
    const PAGE_SIZE = 25; // Deezer limit for /search
    const PAGE_MAX = 2000; // last index we’ll hit (exclusive)
    const PAUSE_MS = this.REQUEST_PAUSE_MS;

    const seen = new Set<number>();
    const result: DeezerTrack[] = [];

    for (const seed of SEEDS) {
      for (let index = 0; index < PAGE_MAX; index += PAGE_SIZE) {
        const url =
          `${this.DEEZER_BASE}/search` +
          `?q=${encodeURIComponent(seed)}` +
          `&limit=${PAGE_SIZE}&index=${index}`;

        let page: DeezerTrack[];
        try {
          const { data } = await firstValueFrom(
            this.http.get<{ data: DeezerTrack[] }>(url)
          );
          page = data.data ?? [];
        } catch (err) {
          throw new BadGatewayException(`Deezer error: ${err.message}`);
        }

        if (!page.length) break;

        for (const track of page) {
          if (!seen.has(track.id)) {
            seen.add(track.id);
            result.push(track);
            if (result.length === requested) return result;
          }
        }

        if (PAUSE_MS) await new Promise((r) => setTimeout(r, PAUSE_MS));
      }
    }

    if (result.length === 0) return [];
    while (result.length < requested) {
      result.push(result[result.length % seen.size]);
    }
    return result;
  }

  async getTrackById(id: string): Promise<ZapTrackDto> {
    // 1. Find the track in the database to get the deezerId
    const track = await this.prisma.track.findUnique({
      where: { id },
    });

    if (!track) {
      throw new NotFoundException(`Track with ID ${id} not found`);
    }

    // 2. Call the Deezer API to get the track details
    try {
      const url = `${this.DEEZER_BASE}/track/${track.deezerId}`;
      const { data } = await firstValueFrom(this.http.get<DeezerTrack>(url));

      // 3. Convert to ZapTrack business object and return DTO
      return ZapTrack.fromDeezerTrack(data, id).toDto();
    } catch (err) {
      throw new BadGatewayException(`Deezer error: ${err.message}`);
    }
  }

  async saveDeezerIds(tracks: DeezerTrack[]): Promise<number> {
    if (!tracks.length) return 0;

    const uniqueIds = Array.from(new Set(tracks.map((t) => t.id)));

    const CHUNK = 1_000;
    let totalInserted = 0;

    for (let i = 0; i < uniqueIds.length; i += CHUNK) {
      const slice = uniqueIds.slice(i, i + CHUNK);
      const data = slice.map((id) => ({ deezerId: BigInt(id) }));

      const { count } = await this.prisma.track.createMany({
        data,
        skipDuplicates: true,
      });

      totalInserted += count;
    }

    return totalInserted;
  }
}
