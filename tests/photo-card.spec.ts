import {TestBed} from '@angular/core/testing';
import {Photo} from '../src/app/shared/models/photo.model';
import {PhotoCard} from '../src/app/components/photo-card/photo-card';

const photo: Photo = {
  id: 'abc',
  url: 'https://picsum.photos/seed/abc/300/300',
  fullSizeUrl: 'https://picsum.photos/seed/abc/1200/800',
};

describe('PhotoCard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [PhotoCard] });
  });

  it('renders the photo thumbnail', () => {
    const fixture = TestBed.createComponent(PhotoCard);
    fixture.componentRef.setInput('photo', photo);
    fixture.detectChanges();
    const img = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe(photo.url);
  });

  it('emits picked with the photo when activated', () => {
    const fixture = TestBed.createComponent(PhotoCard);
    fixture.componentRef.setInput('photo', photo);
    fixture.detectChanges();

    let picked: Photo | undefined;
    fixture.componentInstance.picked.subscribe((p: Photo) => (picked = p));
    (fixture.nativeElement.querySelector('.photo-card') as HTMLElement).click();

    expect(picked).toEqual(photo);
  });

  it('shows the favorite badge only when favorite', () => {
    const fixture = TestBed.createComponent(PhotoCard);
    fixture.componentRef.setInput('photo', photo);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.photo-card-badge')).toBeNull();

    fixture.componentRef.setInput('isFavorite', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.photo-card-badge')).not.toBeNull();
  });
});
