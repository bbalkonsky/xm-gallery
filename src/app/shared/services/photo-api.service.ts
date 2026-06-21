import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {delay} from 'rxjs/operators';
import {Photo} from '../models/photo.model';

@Injectable({ providedIn: 'root' })
export class PhotoApiService {
  public static readonly MIN_DELAY_MS = 200;
  public static readonly MAX_DELAY_MS = 300;

  private readonly baseUrl = 'https://picsum.photos/seed';
  private readonly thumbSize = '300/300';
  private readonly fullSize = '1200/800';

  public getPhotos(page: number, count: number): Observable<Photo[]> {
    const start = page * count;
    const photos = Array.from({ length: count }, (_, i) =>
      this.createPhoto(this.createId(start + i)),
    );
    return of(photos).pipe(delay(this.getRandomDelayMs()));
  }

  public getPhotoById(id: string): Photo {
    return this.createPhoto(id);
  }

  public getRandomDelayMs(): number {
    const { MIN_DELAY_MS, MAX_DELAY_MS } = PhotoApiService;
    return Math.round(MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS));
  }

  private createId(index: number): string {
    const token = Math.random().toString(36).slice(2, 8);
    return `xm-${index}-${token}`;
  }

  private createPhoto(id: string): Photo {
    const seed = encodeURIComponent(id);
    return {
      id,
      url: `${this.baseUrl}/${seed}/${this.thumbSize}`,
      fullSizeUrl: `${this.baseUrl}/${seed}/${this.fullSize}`,
    };
  }
}
