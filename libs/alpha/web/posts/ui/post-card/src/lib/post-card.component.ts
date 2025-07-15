import { Post, PostsStore } from '@alpha/web/posts/data-access';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'lib-alpha-web-post-card',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostCardComponent {
  // Stores
  private readonly postsStore = inject(PostsStore);

  // Inputs
  public readonly $post = input.required<Post>();

  // Methods
  onLike(): void {
    this.postsStore.toggleLike(this.$post().id);
  }

  onDislike(): void {
    this.postsStore.toggleDislike(this.$post().id);
  }
}
