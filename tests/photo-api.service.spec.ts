import {TestBed} from '@angular/core/testing';
import {firstValueFrom} from 'rxjs';
import {PhotoApiService} from '../src/app/shared/services/photo-api.service';

describe('PhotoApiService', () => {
  let service: PhotoApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhotoApiService);
  });

  it('returns the requested number of photos', async () => {
    const photos = await firstValueFrom(service.getPhotos(0, 5));
    expect(photos).toHaveLength(5);
  });

  it('returns photos with unique ids and picsum seed URLs', async () => {
    const photos = await firstValueFrom(service.getPhotos(0, 6));
    expect(new Set(photos.map((p) => p.id)).size).toBe(6);
    for (const p of photos) {
      expect(p.url).toContain('https://picsum.photos/seed/');
      expect(p.fullSizeUrl).toContain('https://picsum.photos/seed/');
    }
  });

  it('produces fresh photos across successive pages', async () => {
    const first = await firstValueFrom(service.getPhotos(0, 4));
    const second = await firstValueFrom(service.getPhotos(1, 4));
    const overlap = first.some((p) => second.some((q) => q.id === p.id));
    expect(overlap).toBe(false);
  });

  it('keeps the simulated delay within 200-300ms', () => {
    const random = vi.spyOn(Math, 'random');

    random.mockReturnValue(0);
    expect(service.getRandomDelayMs()).toBe(PhotoApiService.MIN_DELAY_MS);

    random.mockReturnValue(0.999999);
    expect(service.getRandomDelayMs()).toBe(PhotoApiService.MAX_DELAY_MS);

    random.mockRestore();
  });

  it('does not emit synchronously (emulates network latency)', () => {
    let emitted = false;
    service.getPhotos(0, 1).subscribe(() => (emitted = true));
    expect(emitted).toBe(false);
  });

  it('rebuilds a photo deterministically from its id', () => {
    const a = service.getPhotoById('abc');
    const b = service.getPhotoById('abc');
    expect(a).toEqual(b);
    expect(a.id).toBe('abc');
    expect(a.fullSizeUrl).toContain('/seed/abc/');
  });
});
