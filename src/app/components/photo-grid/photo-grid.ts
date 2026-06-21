import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {Photo} from '../../shared/models/photo.model';
import {PhotoCard} from '../photo-card/photo-card';

@Component({
  selector: 'app-photo-grid',
  imports: [PhotoCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-grid.html',
  styleUrl: './photo-grid.scss',
})
export class PhotoGrid {
  public readonly photos = input.required<Photo[]>();
  public readonly favoriteIds = input<ReadonlySet<string>>(new Set<string>());

  public readonly pickPhoto = output<Photo>();
}
