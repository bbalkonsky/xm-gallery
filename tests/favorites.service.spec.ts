import {TestBed} from '@angular/core/testing';
import {FAVORITES_STORAGE_KEY} from '../src/app/shared/consts/storage';
import {Photo} from '../src/app/shared/models/photo.model';
import {FavoritesService} from '../src/app/shared/services/favorites.service';

const photo = (id: string): Photo => ({
  id,
  url: `https://picsum.photos/seed/${id}/300/300`,
  fullSizeUrl: `https://picsum.photos/seed/${id}/1200/800`,
});

describe('FavoritesService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('starts empty when nothing is stored', () => {
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites()).toEqual([]);
    expect(service.favoriteIds().size).toBe(0);
  });

  it('adds a photo via toggle and reports it as a favorite', () => {
    const service = TestBed.inject(FavoritesService);
    service.toggle(photo('a'));
    expect(service.isFavorite('a')).toBe(true);
    expect(service.favorites().length).toBe(1);
  });

  it('toggles the same photo back off when toggled twice', () => {
    const service = TestBed.inject(FavoritesService);
    const p = photo('a');
    service.toggle(p);
    service.toggle(p);
    expect(service.isFavorite('a')).toBe(false);
    expect(service.favorites()).toEqual([]);
  });

  it('removes a photo', () => {
    const service = TestBed.inject(FavoritesService);
    service.toggle(photo('a'));
    service.remove('a');
    expect(service.isFavorite('a')).toBe(false);
    expect(service.favorites().length).toBe(0);
  });

  it('exposes favorite ids as a set', () => {
    const service = TestBed.inject(FavoritesService);
    service.toggle(photo('a'));
    service.toggle(photo('b'));
    expect(service.favoriteIds()).toEqual(new Set(['a', 'b']));
  });

  it('persists favorites to localStorage', () => {
    const service = TestBed.inject(FavoritesService);
    service.toggle(photo('a'));
    const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]') as Photo[];
    expect(stored.map((p) => p.id)).toEqual(['a']);
  });

  it('loads previously stored favorites on creation', () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([photo('x'), photo('y')]));
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites().length).toBe(2);
    expect(service.isFavorite('x')).toBe(true);
  });

  it('falls back to an empty list when stored data is corrupt', () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, 'not-json');
    const service = TestBed.inject(FavoritesService);
    expect(service.favorites()).toEqual([]);
  });
});
