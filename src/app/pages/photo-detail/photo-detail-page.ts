import {ChangeDetectionStrategy, Component, computed, inject, input} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {Router} from '@angular/router';
import {
  ConfirmDialog,
  ConfirmDialogData,
} from '../../components/confirm-dialog/confirm-dialog';
import {FavoritesService} from '../../shared/services/favorites.service';
import {PhotoApiService} from '../../shared/services/photo-api.service';

@Component({
  selector: 'app-photo-detail-page',
  imports: [MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-detail-page.html',
  styleUrl: './photo-detail-page.scss',
})
export class PhotoDetailPage {
  private readonly apiService = inject(PhotoApiService);
  private readonly favoritesService = inject(FavoritesService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);

  public readonly id = input.required<string>();

  protected readonly photo = computed(() =>
    this.favoritesService.favorites().find((p) => p.id === this.id()) ??
    this.apiService.getPhotoById(this.id()),
  );

  public removeFromFavorites(): void {
    const data: ConfirmDialogData = {
      title: 'Remove from favorites?',
      message: 'This photo will be removed from your favorites.',
      confirmLabel: 'Remove',
    };

    this.dialog
      .open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {data})
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.favoritesService.remove(this.id());
        void this.router.navigate(['/favorites']);
      });
  }
}
