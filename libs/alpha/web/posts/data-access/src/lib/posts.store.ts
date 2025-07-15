import { ProgressBarStore } from '@alpha/web/shell/data-access';
import { setLoaded, setLoading, withCallState, withDevtools } from '@angular-architects/ngrx-toolkit';
import { inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { concatMap, pipe, tap } from 'rxjs';
import { Post, PostsState } from './post.model';
import { PostsService } from './posts.service';

const postsInitialState: PostsState = {
  posts: [],
};

export const PostsStore = signalStore(
  { providedIn: 'root' },
  withState<PostsState>(postsInitialState),
  withMethods(
    (
      store,
      postsService = inject(PostsService),
      progressBarStore = inject(ProgressBarStore),
    ) => ({
      /**
       * Fetches posts from the PostsService and updates the store state.
       */
      loadPosts: rxMethod<void>(
        pipe(
          tap(() => {
            patchState(store, {
              ...postsInitialState,
              ...setLoading('getPosts'),
            });

            progressBarStore.show('getPosts');
          }),
          concatMap(() =>
            postsService.getPosts().pipe(
              tapResponse({
                next: (posts: Post[]) => {
                  patchState(store, {
                    posts: posts,
                    ...setLoaded('getPosts')
                  });
                  progressBarStore.hide('getPosts');
                },
                error: () => {
                  patchState(store, {
                    ...postsInitialState,
                    ...setLoaded('getPosts')
                  });
                  progressBarStore.hide('getPosts');
                },
              }),
            ),
          ),
        ),
      ),

      /**
       * Creates a new post and updates the store state.
       */
      createPost: rxMethod<{ title: string; content: string }>(
        pipe(
          tap(() => {
            progressBarStore.show('createPost');
          }),
          concatMap(({ title, content }) =>
            postsService.createPost(title, content).pipe(
              tapResponse({
                next: (newPost: Post) => {
                  patchState(store, {
                    posts: [newPost, ...store.posts()]
                  });
                  progressBarStore.hide('createPost');
                },
                error: () => {
                  progressBarStore.hide('createPost');
                },
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  withDevtools('posts'),
  withCallState({ collection: 'getPosts' }),
  withHooks({
    onInit: (store) => {
      store.loadPosts();
    },
  }),
);