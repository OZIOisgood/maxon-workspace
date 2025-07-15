import { PostBottomSheetComponent } from '@alpha/web/posts/ui/post-bottom-sheet';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'lib-alpha-web-add-post-button',
  imports: [CommonModule, MatButtonModule, MatIconModule, MatBottomSheetModule],
  templateUrl: './add-post-button.component.html',
  styleUrl: './add-post-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddPostButtonComponent {
  private readonly bottomSheet = inject(MatBottomSheet);

  openBottomSheet(): void {
    this.bottomSheet.open(PostBottomSheetComponent);
  }
}
