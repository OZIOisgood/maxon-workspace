import { DeezerTrack } from './deezer-track.model';

export interface ZapTrackDto {
  id: string;
  title: string;
  preview: string;
  artist: {
    name: string;
    picture: string;
  };
  album: {
    title: string;
    cover: string;
  };
}

export class ZapTrack {
  id: string;
  deezerId: bigint;
  title: string;
  preview: string;
  artistName: string;
  artistPicture: string;
  albumTitle: string;
  albumCover: string;

  /**
   * Create a ZapTrack from a Deezer track API response and a database ID
   *
   * @param {DeezerTrack} deezerTrack - The Deezer track object
   * @param {string} dbId - The database ID to assign to the track
   *
   * @returns {ZapTrack} - The created ZapTrack object
   */
  static fromDeezerTrack(deezerTrack: DeezerTrack, dbId: string): ZapTrack {
    const track = new ZapTrack();
    track.id = dbId;
    track.deezerId = BigInt(deezerTrack.id);
    track.title = deezerTrack.title;
    track.preview = deezerTrack.preview;
    track.artistName = deezerTrack.artist.name;
    track.artistPicture =
      deezerTrack.artist.picture || deezerTrack.artist.picture_medium;
    track.albumTitle = deezerTrack.album.title;
    track.albumCover =
      deezerTrack.album.cover || deezerTrack.album.cover_medium;
    return track;
  }

  /**
   * Convert to the simplified DTO format for API responses
   *
   * @returns {ZapTrackDto} - The DTO representation of the track
   */
  toDto(): ZapTrackDto {
    return {
      id: this.id,
      title: this.title,
      preview: this.preview,
      artist: {
        name: this.artistName,
        picture: this.artistPicture,
      },
      album: {
        title: this.albumTitle,
        cover: this.albumCover,
      },
    };
  }
}
