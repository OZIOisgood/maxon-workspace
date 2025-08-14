import { IEnv } from './env.types';

export const environment: Partial<IEnv> = {
  production: false,
  development: true,
  apiUrl: 'http://localhost:7012/api',
};
