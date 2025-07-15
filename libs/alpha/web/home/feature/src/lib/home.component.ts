import { PostsStore } from '@alpha/web/posts/data-access';
import { AddPostButtonComponent } from '@alpha/web/posts/ui/add-post-button';
import { PostListComponent } from '@alpha/web/posts/ui/post-list';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'lib-alpha-web-home',
  imports: [CommonModule, PostListComponent, AddPostButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  // Stores
  private readonly postsStore = inject(PostsStore);

  // Signals
  protected readonly $posts = this.postsStore.posts;
  protected readonly $postsLoading = this.postsStore.getPostsLoading;
}