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
  error: null,
  isLoading: false,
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
          switchMap((credentials) => {
            // Clear any previous error and set loading state
            patchState(store, { error: null, isLoading: true });
            
            return authService.login(credentials).pipe(
              tapResponse({
                next: (response) => {
                  authService.storeToken(response.access_token);
                  patchState(store, {
                    user: response.user,
                    isAuthenticated: true,
                    token: response.access_token,
                    error: null,
                    isLoading: false,
                  });
                  router.navigate(['/home']);
                },
                error: (error: { status?: number; message?: string }) => {
                  console.error('Login failed:', error);
                  
                  // Determine error message based on status code
                  let errorMessage = 'Login failed. Please try again.';
                  if (error?.status === 401) {
                    errorMessage = 'Invalid email or password. Please check your credentials and try again.';
                  } else if (error?.status === 0 || (error?.status && error.status >= 500)) {
                    errorMessage = 'Server connection failed. Please check your internet connection and try again.';
                  } else if (error?.status === 400) {
                    errorMessage = 'Invalid login request. Please check your input and try again.';
                  }
                  
                  patchState(store, {
                    ...authInitialState,
                    error: errorMessage,
                    isLoading: false,
                  });
                },
              }),
            );
          }),
        ),
      );

      const register = rxMethod<RegisterRequest>(
        pipe(
          switchMap((userData) => {
            // Clear any previous error and set loading state
            patchState(store, { error: null, isLoading: true });
            
            return authService.register(userData).pipe(
              tapResponse({
                next: (response) => {
                  authService.storeToken(response.access_token);
                  patchState(store, {
                    user: response.user,
                    isAuthenticated: true,
                    token: response.access_token,
                    error: null,
                    isLoading: false,
                  });
                  router.navigate(['/home']);
                },
                error: (error: { status?: number; message?: string }) => {
                  console.error('Registration failed:', error);
                  
                  // Determine error message based on status code
                  let errorMessage = 'Registration failed. Please try again.';
                  if (error?.status === 409) {
                    errorMessage = 'An account with this email already exists. Please use a different email or try logging in.';
                  } else if (error?.status === 400) {
                    errorMessage = 'Invalid registration data. Please check your input and try again.';
                  } else if (error?.status === 0 || (error?.status && error.status >= 500)) {
                    errorMessage = 'Server connection failed. Please check your internet connection and try again.';
                  }
                  
                  patchState(store, {
                    ...authInitialState,
                    error: errorMessage,
                    isLoading: false,
                  });
                },
              }),
            );
          }),
        ),
      );

      const logout = () => {
        authService.removeToken();
        patchState(store, {
          user: null,
          isAuthenticated: false,
          token: null,
          error: null,
          isLoading: false,
        });
        router.navigate(['/login']);
      };

      const clearError = () => {
        patchState(store, { error: null });
      };

      const updateProfile = rxMethod<{ name?: string; avatar?: string | null }>(
        pipe(
          switchMap((updateData) => {
            patchState(store, { isLoading: true, error: null });
            
            return authService.updateProfile(updateData).pipe(
              tapResponse({
                next: (user) => {
                  patchState(store, {
                    user,
                    isLoading: false,
                    error: null,
                  });
                },
                error: (error: { status?: number; message?: string }) => {
                  console.error('Update profile failed:', error);
                  let errorMessage = 'Failed to update profile. Please try again.';
                  
                  if (error?.status === 400) {
                    errorMessage = 'Invalid profile data. Please check your input.';
                  } else if (error?.status === 0 || (error?.status && error.status >= 500)) {
                    errorMessage = 'Server connection failed. Please check your internet connection and try again.';
                  }
                  
                  patchState(store, {
                    isLoading: false,
                    error: errorMessage,
                  });
                },
              }),
            );
          }),
        ),
      );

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
        clearError,
        updateProfile,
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
