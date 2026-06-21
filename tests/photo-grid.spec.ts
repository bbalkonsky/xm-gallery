import {TestBed} from '@angular/core/testing';
import {Photo} from '../src/app/shared/models/photo.model';
import {PhotoGrid} from '../src/app/components/photo-grid/photo-grid';

const photos: Photo[] = [
  { id: 'a', url: 'u/a', fullSizeUrl: 'f/a' },
  { id: 'b', url: 'u/b', fullSizeUrl: 'f/b' },
  { id: 'c', url: 'u/c', fullSizeUrl: 'f/c' },
];

describe('PhotoGrid', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [PhotoGrid] });
  });

  it('renders one card per photo', () => {
    const fixture = TestBed.createComponent(PhotoGrid);
    fixture.componentRef.setInput('photos', photos);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('app-photo-card')).toHaveLength(3);
  });

  it('re-emits pickPhoto when a card is picked', () => {
    const fixture = TestBed.createComponent(PhotoGrid);
    fixture.componentRef.setInput('photos', photos);
    fixture.componentRef.setInput('favoriteIds', new Set(['a']));
    fixture.detectChanges();

    let picked: Photo | undefined;
    fixture.componentInstance.pickPhoto.subscribe((p: Photo) => (picked = p));
    (fixture.nativeElement.querySelector('.photo-card') as HTMLElement).click();

    expect(picked).toEqual(photos[0]);
  });
});
