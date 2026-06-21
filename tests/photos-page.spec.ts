import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {of} from 'rxjs';
import {Photo} from '../src/app/shared/models/photo.model';
import {FavoritesService} from '../src/app/shared/services/favorites.service';
import {PhotoApiService} from '../src/app/shared/services/photo-api.service';
import {PhotosPage} from '../src/app/pages/photos/photos-page';

const makePhotos = (count: number, offset = 0): Photo[] =>
  Array.from({ length: count }, (_, i) => {
    const id = `p${offset + i}`;
    return { id, url: `u/${id}`, fullSizeUrl: `f/${id}` };
  });

describe('PhotosPage', () => {
  let api: { getPhotos: ReturnType<typeof vi.fn> };
  let favorites: { favoriteIds: ReturnType<typeof signal<Set<string>>>; toggle: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    api = { getPhotos: vi.fn().mockReturnValue(of(makePhotos(12))) };
    favorites = { favoriteIds: signal(new Set<string>()), toggle: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PhotosPage],
      providers: [
        { provide: PhotoApiService, useValue: api },
        { provide: FavoritesService, useValue: favorites },
      ],
    }).compileComponents();
  });

  it('loads the first page on init and renders the cards', () => {
    const fixture = TestBed.createComponent(PhotosPage);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(api.getPhotos).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelectorAll('app-photo-card')).toHaveLength(12);
  });

  it('appends the next page when loadMore runs', () => {
    api.getPhotos
      .mockReturnValueOnce(of(makePhotos(12, 0)))
      .mockReturnValueOnce(of(makePhotos(12, 12)));

    const fixture = TestBed.createComponent(PhotosPage);
    fixture.detectChanges(); // first page via ngOnInit
    fixture.componentInstance.loadMore(); // second page
    fixture.detectChanges();

    expect(api.getPhotos).toHaveBeenCalledTimes(2);
    expect(fixture.nativeElement.querySelectorAll('app-photo-card')).toHaveLength(24);
  });

  it('toggles a favorite when a photo is picked', () => {
    const fixture = TestBed.createComponent(PhotosPage);
    fixture.detectChanges();
    const [photo] = makePhotos(1);
    fixture.componentInstance.onPick(photo);
    expect(favorites.toggle).toHaveBeenCalledWith(photo);
  });
});
