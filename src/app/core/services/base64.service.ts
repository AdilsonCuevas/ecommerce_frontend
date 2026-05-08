import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Base64Service {
  encode(data: string): string {
    return btoa(unescape(encodeURIComponent(data)));
  }

  decode(data: string): string {
    return decodeURIComponent(escape(atob(data)));
  }

  encodeJson<T>(data: T): string {
    return this.encode(JSON.stringify(data));
  }

  decodeJson<T>(data: string): T {
    return JSON.parse(this.decode(data)) as T;
  }
}