import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

interface UserData {
  id: string; //UUID
  name: string;
  avatarUrl: string;
}

interface Post {
  id: string; //UUID
  user: UserData;
  title: string;
  content: string;
  imageUrls: string[];
}

const MOCKED_POSTS: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'John Doe',
      avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
    },
    title: 'First Post',
    content: `
      The Shiba Inu is the smallest of the six original and distinct spitz
      breeds of dog from Japan. A small, agile dog that copes very well with
      mountainous terrain, the Shiba Inu was originally bred for hunting.
      `,
    imageUrls: ['https://material.angular.dev/assets/img/examples/shiba2.jpg'],
  },
  {
    id: '2',
    user: {
      id: '1',
      name: 'John Doe',
      avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
    },
    title: 'First Post',
    content: `
      The Shiba Inu is the smallest of the six original and distinct spitz
      breeds of dog from Japan. A small, agile dog that copes very well with
      mountainous terrain, the Shiba Inu was originally bred for hunting.
      `,
    imageUrls: ['https://material.angular.dev/assets/img/examples/shiba2.jpg'],
  },
  {
    id: '3',
    user: {
      id: '1',
      name: 'John Doe',
      avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
    },
    title: 'First Post',
    content: `
      The Shiba Inu is the smallest of the six original and distinct spitz
      breeds of dog from Japan. A small, agile dog that copes very well with
      mountainous terrain, the Shiba Inu was originally bred for hunting.
      `,
    imageUrls: ['https://material.angular.dev/assets/img/examples/shiba2.jpg'],
  },
];

@Component({
  selector: 'lib-zap-home',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './zap-home.component.html',
  styleUrl: './zap-home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ZapHomeComponent {
  protected readonly $posts = signal<Post[] | null>(MOCKED_POSTS); // TODO: Fetch from an API
}
