import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {Photo} from '../../shared/models/photo.model';

@Component({
  selector: 'app-photo-card',
  imports: [MatCardModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './photo-card.html',
  styleUrl: './photo-card.scss',
})
export class PhotoCard {
  public readonly photo = input.required<Photo>();
  public readonly isFavorite = input(false);

  public readonly picked = output<Photo>();

  public activate(): void {
    this.picked.emit(this.photo());
  }
}
