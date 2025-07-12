import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'lib-alpha-add-post-button',
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './add-post-button.component.html',
  styleUrl: './add-post-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddPostButtonComponent {}
