import {computed, Injectable, signal} from '@angular/core';
import {FAVORITES_STORAGE_KEY} from '../consts/storage';
import {Photo} from '../models/photo.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly _favorites = signal<Photo[]>(this.load());

  public readonly favorites = this._favorites.asReadonly();

  public readonly favoriteIds = computed(() => new Set(this._favorites().map((p) => p.id)));

  public isFavorite(id: string): boolean {
    return this.favoriteIds().has(id);
  }

  public remove(id: string): void {
    this.setFavorites(this._favorites().filter((p) => p.id !== id));
  }

  public toggle(photo: Photo): void {
    if (this.isFavorite(photo.id)) {
      this.remove(photo.id);
    } else {
      this.setFavorites([photo, ...this._favorites()]);
    }
  }

  private setFavorites(favorites: Photo[]): void {
    this._favorites.set(favorites);
    this.save(favorites);
  }

  private load(): Photo[] {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as Photo[]) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  private save(favorites: Photo[]): void {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error(error);    }
  }
}
