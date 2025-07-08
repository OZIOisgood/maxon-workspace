import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'lib-zap-navbar',
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './zap-navbar.component.html',
  styleUrl: './zap-navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ZapNavbarComponent {}
