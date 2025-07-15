import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Post, PostReaction } from './post.model';

// Backend API types
interface PostResponseDto {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    avatarUrl: string;
  };
  userReaction?: 'LIKE' | 'DISLIKE' | null;
  likesCount: number;
  dislikesCount: number;
}

interface CreatePostDto {
  title: string;
  content: string;
}

interface UpdateReactionDto {
  reaction: 'LIKE' | 'DISLIKE' | null;
}

// Environment injection - we'll get this from the app config
const API_BASE_URL = 'http://localhost:7002/api'; // Development URL

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);

  /**
   * Converts a PostResponseDto from the backend to the frontend Post model
   */
  private mapPostResponseToPost(dto: PostResponseDto): Post {
    return {
      id: dto.id,
      title: dto.title,
      content: dto.content,
      user: {
        id: dto.user.id,
        name: dto.user.name,
        avatarUrl: dto.user.avatarUrl,
      },
      reaction: this.mapReactionType(dto.userReaction),
    };
  }

  /**
   * Maps backend reaction type to frontend PostReaction enum
   */
  private mapReactionType(reaction?: 'LIKE' | 'DISLIKE' | null): PostReaction {
    switch (reaction) {
      case 'LIKE':
        return PostReaction.LIKE;
      case 'DISLIKE':
        return PostReaction.DISLIKE;
      default:
        return PostReaction.NO_REACTION;
    }
  }

  /**
   * Maps frontend PostReaction enum to backend reaction type
   */
  private mapToBackendReaction(reaction: PostReaction): 'LIKE' | 'DISLIKE' | null {
    switch (reaction) {
      case PostReaction.LIKE:
        return 'LIKE';
      case PostReaction.DISLIKE:
        return 'DISLIKE';
      default:
        return null;
    }
  }

  /**
   * Fetches posts from the backend API
   */
  getPosts(): Observable<Post[]> {
    return this.http.get<PostResponseDto[]>(`${API_BASE_URL}/posts`)
      .pipe(
        map(posts => posts.map(post => this.mapPostResponseToPost(post)))
      );
  }

  /**
   * Creates a new post via the backend API
   */
  createPost(title: string, content: string): Observable<Post> {
    const createPostDto: CreatePostDto = { title, content };
    
    return this.http.post<PostResponseDto>(`${API_BASE_URL}/posts`, createPostDto)
      .pipe(
        map(post => this.mapPostResponseToPost(post))
      );
  }

  /**
   * Updates a post's reaction via the backend API
   */
  updatePostReaction(postId: string, reaction: PostReaction): Observable<Post> {
    const updateReactionDto: UpdateReactionDto = {
      reaction: this.mapToBackendReaction(reaction)
    };
    
    return this.http.put<PostResponseDto>(`${API_BASE_URL}/posts/${postId}/reaction`, updateReactionDto)
      .pipe(
        map(post => this.mapPostResponseToPost(post))
      );
  }
}