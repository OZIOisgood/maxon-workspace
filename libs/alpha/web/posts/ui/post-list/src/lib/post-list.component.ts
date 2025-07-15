import { Post } from '@alpha/web/posts/data-access';
import { PostCardComponent } from '@alpha/web/posts/ui/post-card';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lib-alpha-web-post-list',
  imports: [CommonModule, PostCardComponent],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostListComponent {
  // Inputs
  public readonly $posts = input.required<Post[]>();
}
