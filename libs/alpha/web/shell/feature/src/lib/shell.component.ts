import { ContainerComponent } from '@alpha/web/shared/ui/container';
import { FooterComponent } from '@alpha/web/shell/ui/footer';
import { NavbarComponent } from '@alpha/web/shell/ui/navbar';
import { ProgressBarComponent } from '@alpha/web/shell/ui/progress-bar';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent,ProgressBarComponent, ContainerComponent],
  selector: 'lib-alpha-web-shell',
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {}
