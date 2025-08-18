import { AlphaPrismaService } from '@alpha/api/database';
import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdateReactionDto } from './dto/update-reaction.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: AlphaPrismaService) {}

  async findAll(userId?: string): Promise<PostResponseDto[]> {
    const posts = await this.prisma.post.findMany({
      include: {
        user: true,
        reactions: {
          select: {
            type: true,
            userId: true,
          }
        },
        _count: {
          select: {
            reactions: {
              where: {
                type: 'LIKE'
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return posts.map(post => this.mapPostToDto(post, userId));
  }

  async create(createPostDto: CreatePostDto): Promise<PostResponseDto> {
    const userId = createPostDto.userId;
    
    if (!userId) {
      throw new Error('User ID is required');
    }

    const post = await this.prisma.post.create({
      data: {
        title: createPostDto.title,
        content: createPostDto.content,
        userId: userId,
      },
      include: {
        user: true,
        reactions: {
          select: {
            type: true,
            userId: true,
          }
        },
        _count: {
          select: {
            reactions: {
              where: {
                type: 'LIKE'
              }
            }
          }
        }
      },
    });

    return this.mapPostToDto(post, userId);
  }

  async findOne(id: string, userId?: string): Promise<PostResponseDto | null> {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        user: true,
        reactions: {
          select: {
            type: true,
            userId: true,
          }
        },
        _count: {
          select: {
            reactions: {
              where: {
                type: 'LIKE'
              }
            }
          }
        }
      },
    });

    if (!post) {
      return null;
    }

    return this.mapPostToDto(post, userId);
  }

  async updateReaction(postId: string, userId: string, updateReactionDto: UpdateReactionDto): Promise<PostResponseDto> {
    // Verify user exists
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    
    if (!user) {
      throw new Error('User not found');
    }

    // Remove existing reaction if any
    await this.prisma.postReaction.deleteMany({
      where: {
        postId,
        userId: user.id,
      },
    });

    // Add new reaction if provided
    if (updateReactionDto.reaction) {
      await this.prisma.postReaction.create({
        data: {
          postId,
          userId: user.id,
          type: updateReactionDto.reaction,
        },
      });
    }

    // Return updated post using the actual user.id
    const updatedPost = await this.findOne(postId, user.id);
    if (!updatedPost) {
      throw new Error(`Post with id ${postId} not found`);
    }
    return updatedPost;
  }

  async remove(id: string, userId: string): Promise<void> {
    // First, check if the post exists and belongs to the user
    const post = await this.prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      throw new Error('Post not found');
    }

    if (post.userId !== userId) {
      throw new Error('You can only delete your own posts');
    }

    await this.prisma.post.delete({
      where: { id },
    });
  }

  private mapPostToDto(post: {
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
    reactions: {
      type: string;
      userId: string;
    }[];
  }, userId?: string): PostResponseDto {
    const likesCount = post.reactions.filter(r => r.type === 'LIKE').length;
    const dislikesCount = post.reactions.filter(r => r.type === 'DISLIKE').length;
    const userReactionType = userId 
      ? post.reactions.find(r => r.userId === userId)?.type
      : undefined;
    
    const userReaction: 'LIKE' | 'DISLIKE' | null = 
      userReactionType === 'LIKE' ? 'LIKE' :
      userReactionType === 'DISLIKE' ? 'DISLIKE' : null;

    return {
      id: post.id,
      title: post.title,
      content: post.content,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      user: {
        id: post.user.id,
        name: post.user.name,
        avatar: post.user.avatar,
      },
      userReaction,
      likesCount,
      dislikesCount,
    };
  }
}
