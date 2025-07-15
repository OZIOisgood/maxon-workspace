import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PrismaService } from '@alpha/shared/database';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdateReactionDto } from './dto/update-reaction.dto';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly prisma: PrismaService
  ) {}

  @Get()
  async findAll(): Promise<PostResponseDto[]> {
    // In a real app, you'd get the user ID from authentication
    const defaultUserId = await this.getDefaultUserId();
    return this.postsService.findAll(defaultUserId);
  }

  @Post()
  async create(@Body() createPostDto: CreatePostDto): Promise<PostResponseDto> {
    return this.postsService.create(createPostDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<PostResponseDto | null> {
    // In a real app, you'd get the user ID from authentication
    const defaultUserId = await this.getDefaultUserId();
    return this.postsService.findOne(id, defaultUserId);
  }

  @Put(':id/reaction')
  async updateReaction(
    @Param('id') id: string, 
    @Body() updateReactionDto: UpdateReactionDto
  ): Promise<PostResponseDto> {
    // In a real app, you'd get the user ID from authentication
    const defaultUserId = await this.getDefaultUserId();
    return this.postsService.updateReaction(id, defaultUserId, updateReactionDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.postsService.remove(id);
    return { message: 'Post deleted successfully' };
  }

  // Helper method to get default user ID for demo purposes
  private async getDefaultUserId(): Promise<string> {
    // This is a simplified approach for the demo
    // In a real app, you'd get this from JWT token or session
    
    // Find the first user in the database
    const firstUser = await this.prisma.user.findFirst();
    if (firstUser) {
      return firstUser.id;
    }
    
    // If no users exist, create one and return its ID
    const newUser = await this.prisma.user.create({
      data: {
        name: 'John Doe',
        avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
      },
    });
    
    return newUser.id;
  }
}
