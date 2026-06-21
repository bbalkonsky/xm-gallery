import {ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal,} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Photo} from '../../shared/models/photo.model';
import {FavoritesService} from '../../shared/services/favorites.service';
import {PhotoApiService} from '../../shared/services/photo-api.service';
import {Loader} from '../../components/loader/loader';
import {PhotoGrid} from '../../components/photo-grid/photo-grid';
import {InfiniteScrollDirective} from '../../shared/directives/infinite-scroll.directive';

@Component({
  selector: 'app-photos-page',
  imports: [PhotoGrid, Loader, InfiniteScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photos-page.html',
  styleUrl: './photos-page.scss',
})
export class PhotosPage implements OnInit {
  private readonly apiService = inject(PhotoApiService);
  private readonly favoritesService = inject(FavoritesService);
  private readonly destroyRef = inject(DestroyRef);

  private static readonly PAGE_SIZE = 12;
  private page = 0;

  protected readonly photos = signal<Photo[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly favoriteIds = this.favoritesService.favoriteIds;

  public ngOnInit(): void {
    this.loadMore();
  }

  public loadMore(): void {
    if (this.isLoading()) {
      return;
    }
    this.isLoading.set(true);
    this.apiService.getPhotos(this.page, PhotosPage.PAGE_SIZE)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((batch) => {
        this.photos.update((current) => [...current, ...batch]);
        this.page++;
        this.isLoading.set(false);
      });
  }

  public onPick(photo: Photo): void {
    this.favoritesService.toggle(photo);
  }
}
