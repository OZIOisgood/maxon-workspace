import { ProgressBarStore } from '@alpha/web/shell/data-access';
import { setLoaded, setLoading, withCallState, withDevtools } from '@angular-architects/ngrx-toolkit';
import { inject } from '@angular/core';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { concatMap, pipe, tap } from 'rxjs';
import { Post, PostReaction, PostsState } from './post.model';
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
    ) => {
      // Define updatePostReaction as rxMethod first
      const updatePostReaction = rxMethod<{ postId: string; reaction: PostReaction }>(
        pipe(
          concatMap(({ postId, reaction }) =>
            postsService.updatePostReaction(postId, reaction).pipe(
              tapResponse({
                next: (updatedPost: Post) => {
                  const currentPosts = store.posts();
                  const updatedPosts = currentPosts.map(post => 
                    post.id === postId ? updatedPost : post
                  );
                  patchState(store, { posts: updatedPosts });
                },
                error: (error) => {
                  console.error('Failed to update post reaction:', error);
                  // Optionally show error notification here
                },
              }),
            ),
          ),
        ),
      );

      return {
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

        /**
         * Updates the reaction for a specific post via backend API.
         */
        updatePostReaction,

        /**
         * Toggles like reaction for a post.
         */
        toggleLike: (postId: string) => {
          const currentPosts = store.posts();
          const post = currentPosts.find(p => p.id === postId);
          
          if (post) {
            const newReaction = post.reaction === PostReaction.LIKE 
              ? PostReaction.NO_REACTION 
              : PostReaction.LIKE;
            
            // Call the rxMethod directly
            updatePostReaction({ postId, reaction: newReaction });
          }
        },

        /**
         * Toggles dislike reaction for a post.
         */
        toggleDislike: (postId: string) => {
          const currentPosts = store.posts();
          const post = currentPosts.find(p => p.id === postId);
          
          if (post) {
            const newReaction = post.reaction === PostReaction.DISLIKE 
              ? PostReaction.NO_REACTION 
              : PostReaction.DISLIKE;
            
            // Call the rxMethod directly
            updatePostReaction({ postId, reaction: newReaction });
          }
        },
      };
    }
  ),
  withDevtools('posts'),
  withCallState({ collection: 'getPosts' }),
  withHooks({
    onInit: (store) => {
      store.loadPosts();
    },
  }),
);