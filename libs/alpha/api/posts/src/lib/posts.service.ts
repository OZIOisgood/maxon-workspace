import { PrismaService } from '@alpha/shared/database';
import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<PostResponseDto[]> {
    const posts = await this.prisma.post.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return posts.map(post => ({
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
    }));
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
      },
    });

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
    };
  }

  async findOne(id: string): Promise<PostResponseDto | null> {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!post) {
      return null;
    }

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
    };
  }

  async remove(id: string): Promise<void> {
    await this.prisma.post.delete({
      where: { id },
    });
  }
}
