import { ContainerComponent } from '@alpha/web/shared/ui/container';
import { AuthStore } from '@alpha/web/auth/data-access';
import { SettingsComponent } from '@alpha/web/auth/feature/settings';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  imports: [CommonModule, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule, MatDialogModule, ContainerComponent],
  selector: 'lib-alpha-web-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private readonly authStore = inject(AuthStore);
  private readonly dialog = inject(MatDialog);

  // Expose auth signals
  protected readonly user = this.authStore.user;
  protected readonly isAuthenticated = this.authStore.isAuthenticated;

  logout() {
    this.authStore.logout();
  }

  openSettings() {
    this.dialog.open(SettingsComponent, {
      width: '400px',
      maxWidth: '90vw',
    });
  }
}
