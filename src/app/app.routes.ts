import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/photos/photos-page').then((m) => m.PhotosPage),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favorites/favorites-page').then((m) => m.FavoritesPage),
  },
  {
    path: 'photos/:id',
    loadComponent: () =>
      import('./pages/photo-detail/photo-detail-page').then((m) => m.PhotoDetailPage),
  },
  {
    path: '**',
    redirectTo: ''
  },
];
