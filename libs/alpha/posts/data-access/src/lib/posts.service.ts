import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Post, PostReaction } from './post.model';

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
    reaction: PostReaction.NO_REACTION,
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
    reaction: PostReaction.LIKE,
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
    reaction: PostReaction.DISLIKE,
  },
  // {
  //   id: '4',
  //   user: {
  //     id: '1',
  //     name: 'John Doe',
  //     avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
  //   },
  //   title: 'First Post',
  //   content: `
  //     The Shiba Inu is the smallest of the six original and distinct spitz
  //     breeds of dog from Japan. A small, agile dog that copes very well with
  //     mountainous terrain, the Shiba Inu was originally bred for hunting.
  //     `,
  //   reaction: PostReaction.NO_REACTION,
  // },
  // {
  //   id: '5',
  //   user: {
  //     id: '1',
  //     name: 'John Doe',
  //     avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',

  //   },
  //   title: 'First Post',
  //   content: `
  //     The Shiba Inu is the smallest of the six original and distinct spitz
  //     breeds of dog from Japan. A small, agile dog that copes very well with
  //     mountainous terrain, the Shiba Inu was originally bred for hunting.
  //     `,
  //   reaction: PostReaction.LIKE,
  // },
  // {
  //   id: '6',
  //   user: {
  //     id: '1',
  //     name: 'John Doe',
  //     avatarUrl: 'https://material.angular.dev/assets/img/examples/shiba1.jpg',
  //   },
  //   title: 'First Post',
  //   content: `
  //     The Shiba Inu is the smallest of the six original and distinct spitz
  //     breeds of dog from Japan. A small, agile dog that copes very well with
  //     mountainous terrain, the Shiba Inu was originally bred for hunting.
  //     `,
  //   reaction: PostReaction.DISLIKE,
  // },
];

@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);

  // TODO: Fetch from an API
  getPosts(): Observable<Post[]> {
    // send mocked posts for now after 100ms delay
    return new Observable<Post[]>(subscriber => {
      setTimeout(() => {
        subscriber.next(MOCKED_POSTS);
        subscriber.complete();
      }, 1000);
    });
  }
}