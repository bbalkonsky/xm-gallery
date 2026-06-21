import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {Photo} from '../src/app/shared/models/photo.model';
import {FavoritesService} from '../src/app/shared/services/favorites.service';
import {FavoritesPage} from '../src/app/pages/favorites/favorites-page';

const photos: Photo[] = [
  { id: 'a', url: 'u/a', fullSizeUrl: 'f/a' },
  { id: 'b', url: 'u/b', fullSizeUrl: 'f/b' },
];

describe('FavoritesPage', () => {
  let favorites: {
    favorites: ReturnType<typeof signal<Photo[]>>;
    favoriteIds: ReturnType<typeof signal<Set<string>>>;
  };
  let router: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    favorites = {
      favorites: signal(photos),
      favoriteIds: signal(new Set(['a', 'b'])),
    };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [FavoritesPage],
      providers: [
        { provide: FavoritesService, useValue: favorites },
        { provide: Router, useValue: router },
      ],
    }).compileComponents();
  });

  it('renders every favorite photo', () => {
    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-photo-card')).toHaveLength(2);
  });

  it('navigates to the single-photo page when a photo is opened', () => {
    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();
    fixture.componentInstance.openPhoto(photos[0]);
    expect(router.navigate).toHaveBeenCalledWith(['/photos', 'a']);
  });

  it('shows an empty state when there are no favorites', () => {
    favorites.favorites.set([]);
    const fixture = TestBed.createComponent(FavoritesPage);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.favorites-empty')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('app-photo-card')).toBeNull();
  });
});
