import { Injectable } from '@angular/core';
import { IEnv } from '../../environments/env.types';
import { environment } from './../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EnvService {
  public env = environment as IEnv;

  public get isDev(): boolean {
    return !!this.env.development;
  }

  public get isProd(): boolean {
    return !!this.env.production;
  }

  public get apiUrl(): string {
    return this.env.apiUrl;
  }
}
