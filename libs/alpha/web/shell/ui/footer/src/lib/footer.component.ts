import { ContainerComponent } from '@alpha/web/shared/ui/container';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-alpha-web-footer',
  imports: [CommonModule, ContainerComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly currentYear: number = new Date().getFullYear();
}
