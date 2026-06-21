import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {MatDialog} from '@angular/material/dialog';
import {Router} from '@angular/router';
import {of} from 'rxjs';
import {Photo} from '../src/app/shared/models/photo.model';
import {FavoritesService} from '../src/app/shared/services/favorites.service';
import {PhotoApiService} from '../src/app/shared/services/photo-api.service';
import {PhotoDetailPage} from '../src/app/pages/photo-detail/photo-detail-page';

const favPhoto: Photo = { id: 'a', url: 'u/a', fullSizeUrl: 'f/a' };

describe('PhotoDetailPage', () => {
  let favorites: {
    favorites: ReturnType<typeof signal<Photo[]>>;
    isFavorite: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  };
  let api: { getPhotoById: ReturnType<typeof vi.fn> };
  let router: { navigate: ReturnType<typeof vi.fn> };
  let dialog: { open: ReturnType<typeof vi.fn> };

  const whenConfirmDialogReturns = (result: boolean): void => {
    dialog.open.mockReturnValue({ afterClosed: () => of(result) });
  };

  beforeEach(async () => {
    favorites = {
      favorites: signal<Photo[]>([favPhoto]),
      isFavorite: vi.fn((id: string) => id === 'a'),
      remove: vi.fn(),
    };
    api = {
      getPhotoById: vi.fn((id: string) => ({ id, url: `u/${id}`, fullSizeUrl: `f/${id}` })),
    };
    router = { navigate: vi.fn() };
    dialog = { open: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PhotoDetailPage],
      providers: [
        { provide: FavoritesService, useValue: favorites },
        { provide: PhotoApiService, useValue: api },
        { provide: Router, useValue: router },
        { provide: MatDialog, useValue: dialog },
      ],
    }).compileComponents();
  });

  it('shows the full image for a favorited photo without rebuilding it', () => {
    const fixture = TestBed.createComponent(PhotoDetailPage);
    fixture.componentRef.setInput('id', 'a');
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img.photo-detail-img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('f/a');
    expect(api.getPhotoById).not.toHaveBeenCalled();
  });

  it('rebuilds the photo from the id when it is not a favorite', () => {
    const fixture = TestBed.createComponent(PhotoDetailPage);
    fixture.componentRef.setInput('id', 'zzz');
    fixture.detectChanges();
    expect(api.getPhotoById).toHaveBeenCalledWith('zzz');
    const img = fixture.nativeElement.querySelector('img.photo-detail-img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('f/zzz');
  });

  it('removes from favorites and navigates back to the list once confirmed', () => {
    whenConfirmDialogReturns(true);
    const fixture = TestBed.createComponent(PhotoDetailPage);
    fixture.componentRef.setInput('id', 'a');
    fixture.detectChanges();
    fixture.componentInstance.removeFromFavorites();
    expect(dialog.open).toHaveBeenCalled();
    expect(favorites.remove).toHaveBeenCalledWith('a');
    expect(router.navigate).toHaveBeenCalledWith(['/favorites']);
  });

  it('does nothing when the removal is cancelled', () => {
    whenConfirmDialogReturns(false);
    const fixture = TestBed.createComponent(PhotoDetailPage);
    fixture.componentRef.setInput('id', 'a');
    fixture.detectChanges();
    fixture.componentInstance.removeFromFavorites();
    expect(dialog.open).toHaveBeenCalled();
    expect(favorites.remove).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
