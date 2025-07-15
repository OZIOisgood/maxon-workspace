import { ProgressBarStore } from '@alpha/web/shell/data-access';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'lib-alpha-web-progress-bar',
  imports: [CommonModule, MatProgressBarModule],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressBarComponent {
  // Stores
  private readonly progressBarStore = inject(ProgressBarStore);

  // Signals
  protected readonly $isLoading = this.progressBarStore.$isLoading;
}
