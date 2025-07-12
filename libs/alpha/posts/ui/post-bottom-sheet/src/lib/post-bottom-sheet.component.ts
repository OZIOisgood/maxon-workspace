import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'lib-alpha-post-bottom-sheet',
  imports: [CommonModule, MatListModule, MatIconModule],
  templateUrl: './post-bottom-sheet.component.html',
  styleUrl: './post-bottom-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostBottomSheetComponent {}
