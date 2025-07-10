import { ContainerComponent } from '@alpha/shared/ui/container';
import { FooterComponent } from '@alpha/shell/ui/footer';
import { NavbarComponent } from '@alpha/shell/ui/navbar';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent, ContainerComponent],
  selector: 'lib-alpha-shell',
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellComponent {}
