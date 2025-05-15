export interface DeezerTrack {
  id: number;
  title: string;
  duration: number;
  rank: number;
  preview: string;
  artist: {
    id: number;
    name: string;
    link: string;
    picture?: string;
    picture_medium?: string;
  };
  album: { id: number; title: string; cover?: string; cover_medium?: string };
}
