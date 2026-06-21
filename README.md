# XM Gallery

A photo library built with **Angular 22** (standalone components, signals, zoneless
change detection) and **Angular Material**. It shows an infinite, random
photostream and lets you save photos to a persisted Favorites library.

## Features

- **Photos** (`/`) — an infinitely scrolling grid of random photos. Scrolling to the
  bottom loads more, showing a loader while fetching. Clicking a photo toggles it in
  Favorites (favorited cards are highlighted).
- **Favorites** (`/favorites`) — a plain grid of saved photos. Clicking one opens its
  single-photo page. The list **persists across refreshes** via `localStorage`.
- **Single photo** (`/photos/:id`) — a full-size photo with a *Remove from favorites*
  action. The header is present here too.

## How it works

- **Emulated API** — `PhotoApiService` generates photos locally (no backend) and
  returns them after a random **200–300 ms** delay to mimic a network round-trip.
  Images come from [picsum.photos](https://picsum.photos) via the deterministic
  `/seed/{id}/w/h` endpoint, so a photo can be rebuilt from its id alone (e.g. on a
  hard refresh of `/photos/:id`).
- **Infinite scroll** — implemented from scratch in `InfiniteScrollDirective` using
  `IntersectionObserver` on a sentinel element (no third-party library).
- **State & persistence** — `FavoritesService` holds favorites in a signal and mirrors
  every change to `localStorage`.

## Project structure

```
src/app/
  app.ts, app.html, app.scss         # root standalone component
  app.config.ts                      # application providers (bootstrap config)
  app.routes.ts                      # top-level routes
  components/                         # reusable UI components
    header/  loader/  photo-card/  photo-grid/  confirm-dialog/
  pages/                             # lazy-loaded route components
    photos/         photos-page
    favorites/      favorites-page
    photo-detail/   photo-detail-page
  shared/
    models/photo.model.ts            # Photo interface
    services/photo-api.service.ts    # emulated, delayed photo API
    services/favorites.service.ts    # signal store + localStorage persistence
    directives/infinite-scroll.directive.ts
    consts/storage.ts                # localStorage key(s)
tests/                               # all unit specs (one *.spec.ts per subject)
```

## Commands

| Command | Description |
| --- | --- |
| `npm start` | Dev server at `http://localhost:4200/` |
| `npm run build` | Production build to `dist/` |
| `npm test` | Run unit tests once (Vitest) |

> Requires Node `^22.22.3`, `^24.15.0`, or `>=26` (Angular 22's engine constraint).
> Built and tested on Node 24.17.0.

## Testing

Unit tests run on **Vitest** (the Angular 22 default) via `ng test`. Specs live in the
top-level `tests/` folder (configured via the `test` target's `include` in `angular.json`),
separate from the source under `src/`. Coverage spans the
services, the infinite-scroll directive, the shared components, and all three feature
pages.
