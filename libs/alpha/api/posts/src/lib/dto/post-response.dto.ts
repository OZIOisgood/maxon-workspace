export interface PostResponseDto {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    name: string;
    avatar: string | null;
  };
  userReaction?: 'LIKE' | 'DISLIKE' | null;
  likesCount: number;
  dislikesCount: number;
}
