import { Injectable, Logger } from '@nestjs/common';
import { Post } from '@prisma/client';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fetches all posts from the database.
   *
   * @returns {Promise<Post[]>} A promise that resolves to an array of Post objects.
   */
  public async getPosts(): Promise<Post[]> {
    const posts = await this.prisma.post.findMany();

    this.logger.log({
      'Fetched posts:': posts,
    });

    return posts;
  }
}
