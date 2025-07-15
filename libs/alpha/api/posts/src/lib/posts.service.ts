import { PrismaService } from '@alpha/shared/database';
import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdateReactionDto } from './dto/update-reaction.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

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
    // For now, we'll use a default user. In a real app, this would come from authentication
    let defaultUser = await this.prisma.user.findFirst();
    
    if (!defaultUser) {
      // Create a default user if none exists
      defaultUser = await this.prisma.user.create({
        data: {
          name: 'John Doe',
          avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
        },
      });
    }

    const post = await this.prisma.post.create({
      data: {
        title: createPostDto.title,
        content: createPostDto.content,
        userId: defaultUser.id,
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

    return this.mapPostToDto(post, defaultUser.id);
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
    // Get or create default user for demo purposes
    let user = await this.prisma.user.findUnique({ where: { id: userId } });
    
    if (!user) {
      // If the specific user doesn't exist, find the first existing user (for demo)
      user = await this.prisma.user.findFirst();
      if (!user) {
        user = await this.prisma.user.create({
          data: {
            name: 'John Doe',
            avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
          },
        });
      }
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

  async remove(id: string): Promise<void> {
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
      avatarUrl: string;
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
        avatarUrl: post.user.avatarUrl,
      },
      userReaction,
      likesCount,
      dislikesCount,
    };
  }
}
