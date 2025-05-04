import { Injectable } from '@angular/core';

declare global {
  interface Window {
    runtimeConfig?: {
      apiUrl?: string;
    };
  }
}

const NOT_SET = 'NOT_SET';

@Injectable({
  providedIn: 'root',
})
export class RuntimeConfigService {
  public config = window.runtimeConfig || {};

  get apiUrl(): string {
    return this.config.apiUrl || NOT_SET;
  }
}
