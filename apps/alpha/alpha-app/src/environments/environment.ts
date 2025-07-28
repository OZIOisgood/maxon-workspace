import { IEnv } from './env.types';

const NOT_SET = 'NOT_SET';

export const environment: IEnv = {
  production: false,
  development: false,
  apiUrl: NOT_SET,
};
