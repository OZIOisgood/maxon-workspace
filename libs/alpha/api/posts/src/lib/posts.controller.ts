import { Body, Controller, Delete, Get, Param, Post, Put, Request } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdateReactionDto } from './dto/update-reaction.dto';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
  ) {}

  @Get()
  async findAll(@Request() req): Promise<PostResponseDto[]> {
    const userId = req.user.sub;
    return this.postsService.findAll(userId);
  }

  @Post()
  async create(@Body() createPostDto: CreatePostDto, @Request() req): Promise<PostResponseDto> {
    const userId = req.user.sub;
    return this.postsService.create({ ...createPostDto, userId });
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req): Promise<PostResponseDto | null> {
    const userId = req.user.sub;
    return this.postsService.findOne(id, userId);
  }

  @Put(':id/reaction')
  async updateReaction(
    @Param('id') id: string, 
    @Body() updateReactionDto: UpdateReactionDto,
    @Request() req
  ): Promise<PostResponseDto> {
    const userId = req.user.sub;
    return this.postsService.updateReaction(id, userId, updateReactionDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req): Promise<{ message: string }> {
    const userId = req.user.sub;
    await this.postsService.remove(id, userId);
    return { message: 'Post deleted successfully' };
  }
}
