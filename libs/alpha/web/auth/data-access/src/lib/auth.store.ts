import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tapResponse } from '@ngrx/operators';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap } from 'rxjs';
import { AuthState, LoginRequest, RegisterRequest } from './auth.model';
import { AuthService } from './auth.service';

const authInitialState: AuthState = {
  user: null,
  isAuthenticated: false,
  token: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState<AuthState>(authInitialState),
  withMethods(
    (
      store,
      authService = inject(AuthService),
      router = inject(Router),
    ) => {
      
      const login = rxMethod<LoginRequest>(
        pipe(
          switchMap((credentials) =>
            authService.login(credentials).pipe(
              tapResponse({
                next: (response) => {
                  authService.storeToken(response.access_token);
                  patchState(store, {
                    user: response.user,
                    isAuthenticated: true,
                    token: response.access_token,
                  });
                  router.navigate(['/home']);
                },
                error: (error) => {
                  console.error('Login failed:', error);
                  patchState(store, authInitialState);
                },
              }),
            ),
          ),
        ),
      );

      const register = rxMethod<RegisterRequest>(
        pipe(
          switchMap((userData) =>
            authService.register(userData).pipe(
              tapResponse({
                next: (response) => {
                  authService.storeToken(response.access_token);
                  patchState(store, {
                    user: response.user,
                    isAuthenticated: true,
                    token: response.access_token,
                  });
                  router.navigate(['/home']);
                },
                error: (error) => {
                  console.error('Registration failed:', error);
                  patchState(store, authInitialState);
                },
              }),
            ),
          ),
        ),
      );

      const logout = () => {
        authService.removeToken();
        patchState(store, {
          user: null,
          isAuthenticated: false,
          token: null,
        });
        router.navigate(['/login']);
      };

      const loadProfile = rxMethod<void>(
        pipe(
          switchMap(() =>
            authService.getProfile().pipe(
              tapResponse({
                next: (user) => {
                  patchState(store, {
                    user,
                    isAuthenticated: true,
                    token: authService.getToken(),
                  });
                },
                error: (error: unknown) => {
                  console.error('Load profile failed:', error);
                  // Only clear auth state if it's a 401 (unauthorized) error
                  // Other errors (network, etc.) shouldn't log the user out
                  const isUnauthorized = error && 
                    typeof error === 'object' && 
                    'status' in error && 
                    (error as { status: number }).status === 401;
                  
                  if (isUnauthorized) {
                    authService.removeToken();
                    patchState(store, {
                      user: null,
                      isAuthenticated: false,
                      token: null,
                    });
                    router.navigate(['/login']);
                  }
                },
              }),
            ),
          ),
        ),
      );

      const initializeAuth = () => {
        const token = authService.getToken();
        if (token && authService.isAuthenticated()) {
          // We have a valid token, immediately set authenticated state
          // This ensures guards work correctly on page reload
          patchState(store, {
            isAuthenticated: true,
            token: token,
          });
          // Then load the user profile in the background
          loadProfile();
        } else {
          // No valid token, clear the auth state
          authService.removeToken();
          patchState(store, {
            user: null,
            isAuthenticated: false,
            token: null,
          });
        }
      };

      return {
        login,
        register,
        logout,
        loadProfile,
        initializeAuth,
      };
    }
  ),
  withDevtools('auth'),
  withHooks({
    onInit: (store) => {
      store.initializeAuth();
    },
  }),
);
