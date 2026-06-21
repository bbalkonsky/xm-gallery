import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {Photo} from '../../shared/models/photo.model';
import {FavoritesService} from '../../shared/services/favorites.service';
import {PhotoGrid} from '../../components/photo-grid/photo-grid';

@Component({
  selector: 'app-favorites-page',
  imports: [PhotoGrid],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.scss',
})
export class FavoritesPage {
  private readonly favoritesService = inject(FavoritesService);
  private readonly router = inject(Router);

  protected readonly photos = this.favoritesService.favorites;
  protected readonly favoriteIds = this.favoritesService.favoriteIds;

  public openPhoto(photo: Photo): void {
    void this.router.navigate(['/photos', photo.id]);
  }
}
