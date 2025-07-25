import { InjectionToken } from '@angular/core';

/**
 * Interface for environment configuration
 */
export interface EnvironmentConfig {
  apiUrl: string;
  production: boolean;
  development: boolean;
}

/**
 * Injection token for environment configuration
 * This allows libraries to receive environment config without directly importing environment files
 */
export const ENVIRONMENT_CONFIG = new InjectionToken<EnvironmentConfig>('EnvironmentConfig', {
  providedIn: 'root',
  factory: () => {
    throw new Error('ENVIRONMENT_CONFIG must be provided in app configuration');
  }
});
