import { ShellComponent } from '@alpha/web/shell/feature';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter, map } from 'rxjs/operators';

@Component({
  imports: [CommonModule, ShellComponent, RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private router = inject(Router);
  
  // Routes that should not use the shell (full-screen layouts)
  authRoutes = ['/login', '/register'];
  
  showShell$ = this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map((event: NavigationEnd) => !this.authRoutes.includes(event.url))
  );
}
