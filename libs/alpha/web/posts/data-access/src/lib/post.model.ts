export enum PostReaction {
  NO_REACTION = 0,
  LIKE = 1,
  DISLIKE = 2,
}

export interface UserData {
  id: string; // UUID
  name: string;
  avatar: string | null;
}

export interface Post {
  id: string; // UUID
  user: UserData;
  title: string;
  content: string;
  reaction: PostReaction;
}

export interface PostsState {
  posts: Post[];
}